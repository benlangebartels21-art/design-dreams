'use client';

import { useCarStore } from '@/lib/store';

export default function CarDesigner() {
  const car = useCarStore((state) => state.car);
  const updateCar = useCarStore((state) => state.updateCar);
  const isSimulating = useCarStore((state) => state.isSimulating);
  const setSimulating = useCarStore((state) => state.setSimulating);
  const resetCar = useCarStore((state) => state.resetCar);

  const handleSliderChange = (field: string, value: number) => {
    updateCar({ [field]: value });
  };

  return (
    <div className="bg-slate-900 text-white p-6 overflow-y-auto max-h-screen">
      <h2 className="text-2xl font-bold mb-6">Car Designer</h2>

      {/* Design Parameters */}
      <div className="space-y-4 mb-8">
        <h3 className="text-lg font-semibold border-b border-slate-700 pb-2">
          Body Dimensions
        </h3>

        <div>
          <label className="block text-sm mb-2">
            Length: {car.bodyLength.toFixed(1)}m
          </label>
          <input
            type="range"
            min="3"
            max="8"
            step="0.1"
            value={car.bodyLength}
            onChange={(e) => handleSliderChange('bodyLength', parseFloat(e.target.value))}
            disabled={isSimulating}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Width: {car.bodyWidth.toFixed(1)}m
          </label>
          <input
            type="range"
            min="1"
            max="3"
            step="0.1"
            value={car.bodyWidth}
            onChange={(e) => handleSliderChange('bodyWidth', parseFloat(e.target.value))}
            disabled={isSimulating}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Height: {car.bodyHeight.toFixed(1)}m
          </label>
          <input
            type="range"
            min="1"
            max="3"
            step="0.1"
            value={car.bodyHeight}
            onChange={(e) => handleSliderChange('bodyHeight', parseFloat(e.target.value))}
            disabled={isSimulating}
            className="w-full"
          />
        </div>
      </div>

      {/* Wheel & Performance */}
      <div className="space-y-4 mb-8">
        <h3 className="text-lg font-semibold border-b border-slate-700 pb-2">
          Wheels & Performance
        </h3>

        <div>
          <label className="block text-sm mb-2">
            Wheel Radius: {car.wheelRadius.toFixed(2)}m
          </label>
          <input
            type="range"
            min="0.3"
            max="1"
            step="0.05"
            value={car.wheelRadius}
            onChange={(e) => handleSliderChange('wheelRadius', parseFloat(e.target.value))}
            disabled={isSimulating}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Engine Power: {car.enginePower}hp
          </label>
          <input
            type="range"
            min="50"
            max="500"
            step="10"
            value={car.enginePower}
            onChange={(e) => handleSliderChange('enginePower', parseFloat(e.target.value))}
            disabled={isSimulating}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Mass: {car.mass}kg
          </label>
          <input
            type="range"
            min="800"
            max="3000"
            step="50"
            value={car.mass}
            onChange={(e) => handleSliderChange('mass', parseFloat(e.target.value))}
            disabled={isSimulating}
            className="w-full"
          />
        </div>
      </div>

      {/* Color */}
      <div className="space-y-4 mb-8">
        <h3 className="text-lg font-semibold border-b border-slate-700 pb-2">
          Appearance
        </h3>

        <div>
          <label className="block text-sm mb-2">Color</label>
          <input
            type="color"
            value={car.color}
            onChange={(e) => handleSliderChange('color', e.target.value as any)}
            disabled={isSimulating}
            className="w-full h-10 cursor-pointer"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="bg-slate-800 p-4 rounded mb-8 text-sm space-y-2">
        <div className="flex justify-between">
          <span>Power-to-Weight:</span>
          <span className="font-semibold">
            {(car.enginePower / car.mass).toFixed(2)} hp/kg
          </span>
        </div>
        <div className="flex justify-between">
          <span>Estimated 0-60:</span>
          <span className="font-semibold">
            {(3 + 10 / (car.enginePower / car.mass)).toFixed(1)}s
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-2">
        <button
          onClick={() => setSimulating(!isSimulating)}
          className={`w-full py-3 px-4 rounded font-semibold transition ${
            isSimulating
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-green-600 hover:bg-green-700'
          }`}
        >
          {isSimulating ? '⏹ Stop Simulation' : '▶ Start Simulation'}
        </button>

        <button
          onClick={resetCar}
          disabled={isSimulating}
          className="w-full py-2 px-4 rounded bg-slate-700 hover:bg-slate-600 disabled:opacity-50"
        >
          Reset Design
        </button>
      </div>

      {isSimulating && (
        <div className="mt-6 p-4 bg-slate-800 rounded text-sm">
          <p className="font-semibold mb-2">Controls:</p>
          <p>↑ W - Forward | ↓ S - Backward</p>
          <p>← A - Left | → D - Right</p>
          <p className="mt-2 text-slate-400">Rotate view: drag with mouse</p>
        </div>
      )}
    </div>
  );
}
