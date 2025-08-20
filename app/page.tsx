"use client";

import { useRef, useState } from "react";
import styles from "./page.module.css";

type commandResultType = {
  error: string;
  stdout: string;
  stderr: string;
};

type resultType = {
  data: commandResultType;
  ok: boolean;
};

export default function Home() {
  const [command, setCommand] = useState("");
  const [disabled, setDisabled] = useState(false);
  const buttonRef = useRef(null);
  const [commandResult, setCommandResult] = useState<commandResultType>({
    error: "",
    stdout: "",
    stderr: "",
  });

  async function handleClick() {
    if (disabled === true) return;
    setDisabled(true);

    try {
      const response = await fetch("/api/test", { method: "POST", body: JSON.stringify({ command }) });
      const result: resultType = await response.json();
      setCommandResult(result.data);
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      setDisabled(false);
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <textarea className={styles.textarea} rows={30} value={command} onChange={(e) => setCommand(e.target.value)}></textarea>
        <button ref={buttonRef} onClick={handleClick}>
          execute
        </button>
      </div>
      <div className={styles.right}>
        <textarea className={styles.textarea} value={commandResult.error}></textarea>
        <textarea className={styles.textarea} value={commandResult.stdout}></textarea>
        <textarea className={styles.textarea} value={commandResult.stderr}></textarea>
      </div>
    </div>
  );
}
