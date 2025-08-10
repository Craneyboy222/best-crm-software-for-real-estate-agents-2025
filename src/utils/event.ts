import EventEmitter from 'events';

class EventBus extends EventEmitter {}

const eventBus = new EventBus();

export function emitEvent(eventName: string, data: any): void {
    eventBus.emit(eventName, data);
}

export function subscribeToEvent(eventName: string, listener: (data: any) => void): void {
    eventBus.on(eventName, listener);
}

export default eventBus;