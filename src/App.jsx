
import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);
    const [laps, setLaps] = useState([]);

    const startTime = useRef(null);
    const elapsed = useRef(0);
    const previousLap = useRef(0);

    useEffect(() => {
        if (!running) return;

        const interval = setInterval(() => {
            const currentElapsed =
                elapsed.current + (performance.now() - startTime.current);

            setTime(currentElapsed);
        }, 10);

        return () => clearInterval(interval);
    }, [running]);

    const start = () => {
        if (running) return;

        startTime.current = performance.now();
        setRunning(true);
    };

    const pause = () => {
        if (!running) return;

        elapsed.current += performance.now() - startTime.current;
        setTime(elapsed.current);
        setRunning(false);
    };

    const reset = () => {
        setRunning(false);
        elapsed.current = 0;
        startTime.current = null;
        previousLap.current = 0;
        setTime(0);
        setLaps([]);
    };

    const addLap = () => {
        if (!running) return;

        const lapDuration = time - previousLap.current;

        setLaps((prev) => [
            {
                number: prev.length + 1,
                total: time,
                split: lapDuration,
            },
            ...prev,
        ]);

        previousLap.current = time;
    };

    const formatTime = (milliseconds) => {
        const totalCentiseconds = Math.floor(milliseconds / 10);

        const centiseconds = totalCentiseconds % 100;
        const seconds = Math.floor(totalCentiseconds / 100) % 60;
        const minutes = Math.floor(totalCentiseconds / 6000) % 60;
        const hours = Math.floor(totalCentiseconds / 360000);

        return [
            String(hours).padStart(2, "0"),
            String(minutes).padStart(2, "0"),
            String(seconds).padStart(2, "0"),
        ].join(":") + "." + String(centiseconds).padStart(2, "0");
    };

    return (
        <div className="app">
            <div className="stopwatch-card">
                <h1>STOPWATCH</h1>
                <p className="subtitle">Precision timing made simple</p>

                <div className="timer">
                    {formatTime(time)}
                </div>

                <div className="status">
                    {running ? "● RUNNING" : time > 0 ? "● PAUSED" : "● READY"}
                </div>

                <div className="buttons">
                    {!running ? (
                        <button className="start" onClick={start}>
                            {time > 0 ? "Resume" : "Start"}
                        </button>
                    ) : (
                        <button className="pause" onClick={pause}>
                            Pause
                        </button>
                    )}

                    <button
                        className="lap"
                        onClick={addLap}
                        disabled={!running}
                    >
                        Lap
                    </button>

                    <button
                        className="reset"
                        onClick={reset}
                        disabled={time === 0 && laps.length === 0}
                    >
                        Reset
                    </button>
                </div>

                <div className="lap-section">
                    <h2>Lap Records</h2>

                    {laps.length === 0 ? (
                        <p className="empty">No laps recorded yet</p>
                    ) : (
                        <div className="lap-list">
                            <div className="lap-heading">
                                <span>Lap</span>
                                <span>Split Time</span>
                                <span>Total Time</span>
                            </div>

                            {laps.map((lap) => (
                                <div className="lap-row" key={lap.number}>
                                    <span>Lap {lap.number}</span>
                                    <span>{formatTime(lap.split)}</span>
                                    <span>{formatTime(lap.total)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
