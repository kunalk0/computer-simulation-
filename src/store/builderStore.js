import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useBuilderStore = create(
    persist(
        (set, get) => ({
            // The current build configuration
            build: {
                cpu: null,
                gpu: null,
                ram: null,
                motherboard: null,
                storage: null,
                psu: null,
                case: null,
                cooler: null,
                fan: null,
                monitor: null,
                keyboard: null,
                mouse: null
            },

            // Available slots and their status
            slots: ['motherboard', 'cpu', 'ram', 'gpu', 'storage', 'psu', 'case', 'cooler', 'fan', 'monitor', 'keyboard', 'mouse'],

            // Actions
            addComponent: (type, component) => {
                // Simple validation: Check if slot is empty or replace
                // In a real app, we'd check compatibility here (e.g. socket type)
                set((state) => ({
                    build: { ...state.build, [type]: component }
                }));
            },

            removeComponent: (type) => {
                set((state) => ({
                    build: { ...state.build, [type]: null }
                }));
            },

            resetBuild: () => {
                set({
                    build: {
                        cpu: null,
                        gpu: null,
                        ram: null,
                        motherboard: null,
                        storage: null,
                        psu: null,
                        case: null,
                        cooler: null,
                        fan: null,
                        monitor: null,
                        keyboard: null,
                        mouse: null
                    }
                });
            },

            // Computed: Check if build is complete (simplified)
            isComplete: () => {
                const state = get();
                // All components are required for a "complete" build
                const required = ['cpu', 'gpu', 'ram', 'motherboard', 'storage', 'psu', 'cooler', 'case', 'monitor', 'keyboard', 'mouse'];
                return required.every(id => !!state.build[id]);
            }
        }),
        {
            name: 'builder-storage', // unique name for localStorage key
            partialize: (state) => ({ build: state.build }), // only persist the build object
        }
    )
);
