import { createSignal, onCleanup, type Component } from 'solid-js';

const AutoTurning: Component = () => {
  let [maxTime, setMaxTime] = createSignal(10);
  let [elapsedTime, setElapsedTime] = createSignal(0);
  let timerId: number | null = null;

  onCleanup(() => {
    if (timerId !== null) {
      clearInterval(timerId);
    }
  });

  return (
    <div class='text-left'>
      <div>Auto Turning 自动翻页</div>
      <div class="flex">
        <input
          type="number"
          class="input validator box-border"
          required
          min="0"
          value={maxTime()}
          onchange={(e) => { setMaxTime(() => Number((e.target as HTMLInputElement).value)); }}
        />
        <input type="checkbox" checked={false} class="checkbox shadow-none" onchange={(e) => {
          setElapsedTime(0);
          if (!e.target.checked && timerId !== null) {
            clearInterval(timerId);
          } else {
            timerId = setInterval(() => {
              let nextTime = (elapsedTime() + 1) % (maxTime() + 1);
              if (nextTime === 0) {
                let nextButton = document.getElementById('next');
                nextButton?.click();
              }
              setElapsedTime(nextTime);
            }, 1000);
          }
        }} />
      </div>
      <progress class="progress progress-primary w-full" value={elapsedTime()} max={maxTime()}></progress>
    </div>
  );
};

export default AutoTurning;
