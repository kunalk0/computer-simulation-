import { create } from 'zustand';

export const useSimulatorStore = create((set, get) => ({
    // System Power State
    power: false,

    // Boot Sequence Step (0-5)
    bootStep: 0,

    // Logs for the "BIOS" screen
    logs: [],

    // Actions
    togglePower: () => {
        const { power } = get();
        if (power) {
            // Turn off
            set({ power: false, bootStep: 0, logs: [] });
        } else {
            // Turn on
            set({
                power: true,
                logs: [{
                    message: '> Power Button Pressed...',
                    timestamp: new Date().toLocaleTimeString(),
                    type: 'info'
                }, {
                    message: '> PSU Initializing...',
                    timestamp: new Date().toLocaleTimeString(),
                    type: 'info'
                }]
            });
            get().runBootSequence();
        }
    },

    runBootSequence: () => {
        const steps = [
            { step: 1, msg: '> Motherboard receiving power...', delay: 1000 },
            { step: 2, msg: '> CPU Fan spinning up...', delay: 2000 },
            { step: 3, msg: '> POST: Checking RAM... OK\n> POST: Checking GPU... OK', delay: 3500 },
            { step: 4, msg: '> BIOS/UEFI Loaded.\n> Bootloader found on Storage.', delay: 5500 },
            { step: 5, msg: '> Loading Operating System...', delay: 7000 },
        ];

        steps.forEach(({ step, msg, delay }) => {
            setTimeout(() => {
                const { power } = get();
                if (!power) return; // Stop if powered off mid-boot

                set((state) => ({
                    bootStep: step,
                    logs: [...state.logs, {
                        message: msg,
                        timestamp: new Date().toLocaleTimeString(),
                        type: 'info'
                    }]
                }));
            }, delay);
        });
    },
    resetSimulator: () => {
        set({ power: false, bootStep: 0, logs: [] });
    }
}));
