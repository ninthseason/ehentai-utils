import type { Component } from 'solid-js';
import AutoTurning from './AutoTurning';

const App: Component = () => {
  return (
    <div class='fixed right-0 top-0'>
      <div class="w-2xs collapse collapse-arrow bg-base-100 border-base-300 border">
        <input type="checkbox" />
        <div class="collapse-title font-semibold box-border">EHentai Utils Settings</div>
        <div class="collapse-content text-sm">
          <AutoTurning />
        </div>
      </div>
    </div>
  );
};

export default App;
