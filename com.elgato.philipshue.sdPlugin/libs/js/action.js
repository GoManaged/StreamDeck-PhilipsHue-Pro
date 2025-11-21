/// <reference path="constants.js" />

import { ELGEventEmitter } from './events.js';
import { Events } from './constants.js';
globalThis.EM = ELGEventEmitter;
/**
 * @class Action
 * A Stream Deck plugin action, where you can register callback functions for different events
 */
class ELGSDAction {
	UUID;
	on = ELGEventEmitter.on;
	emit = ELGEventEmitter.emit;
    off = [];

	constructor(UUID) {
		if (!UUID) {
			console.error(
				'An action UUID matching the action UUID in your manifest is required when creating Actions.'
			);
		}

		this.UUID = UUID;
	}

    removeListeners() {
        // this.off.forEach((off) => console.log('ELGSDAction:removing listener',off));
        this.off.forEach((off) => off());
    }   // removeListeners

	/**
	 * Registers a callback function for the didReceiveSettings event, which fires when calling getSettings
	 * @param {function} fn
	 */
	onDidReceiveSettings(fn) {
		if (!fn) {
			console.error(
				'A callback function for the didReceiveSettings event is required for onDidReceiveSettings.'
			);
		}

		const off = this.on(`${this.UUID}.${Events.didReceiveSettings}`, (jsn) => fn(jsn));
        this.off.push(off);
		return this;
	}

	/**
	 * Registers a callback function for the keyDown event, which fires when pressing a key down
	 * @param {function} fn
	 */
	onKeyDown(fn) {
		if (!fn) {
			console.error('A callback function for the keyDown event is required for onKeyDown.');
		}

		const off = this.on(`${this.UUID}.${Events.keyDown}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the keyUp event, which fires when releasing a key
	 * @param {function} fn
	 */
	onKeyUp(fn) {
		if (!fn) {
			console.error('A callback function for the keyUp event is required for onKeyUp.');
		}

		const off = this.on(`${this.UUID}.${Events.keyUp}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the willAppear event, which fires when an action appears on the canvas
	 * @param {function} fn
	 */
	onWillAppear(fn) {
		if (!fn) {
			console.error(
				'A callback function for the willAppear event is required for onWillAppear.'
			);
		}

        const off = this.on(`${this.UUID}.${Events.willAppear}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the willAppear event, which fires when an action disappears on the canvas
	 * @param {function} fn
	 */
	onWillDisappear(fn) {
		if (!fn) {
			console.error(
				'A callback function for the willDisappear event is required for onWillDisappear.'
			);
		}

		const off = this.on(`${this.UUID}.${Events.willDisappear}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the titleParametersDidChange event, which fires when a user changes the key title
	 * @param {function} fn
	 */
	onTitleParametersDidChange(fn) {
		if (!fn) {
			console.error(
				'A callback function for the titleParametersDidChange event is required for onTitleParametersDidChange.'
			);
		}

		const off = this.on(`${this.UUID}.${Events.titleParametersDidChange}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the propertyInspectorDidAppear event, which fires when the property inspector is displayed
	 * @param {function} fn
	 */
	onPropertyInspectorDidAppear(fn) {
		if (!fn) {
			console.error(
				'A callback function for the propertyInspectorDidAppear event is required for onPropertyInspectorDidAppear.'
			);
		}

		const off = this.on(`${this.UUID}.${Events.propertyInspectorDidAppear}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the propertyInspectorDidDisappear event, which fires when the property inspector is closed
	 * @param {function} fn
	 */
	onPropertyInspectorDidDisappear(fn) {
		if (!fn) {
			console.error(
				'A callback function for the propertyInspectorDidDisappear event is required for onPropertyInspectorDidDisappear.'
			);
		}

		const off = this.on(`${this.UUID}.${Events.propertyInspectorDidDisappear}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the sendToPlugin event, which fires when the property inspector uses the sendToPlugin api
	 * @param {function} fn
	 */
	onSendToPlugin(fn) {
		if (!fn) {
			console.error(
				'A callback function for the sendToPlugin event is required for onSendToPlugin.'
			);
		}

		const off = this.on(`${this.UUID}.${Events.sendToPlugin}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the onDialRotate event, which fires when a SD+ dial was rotated
	 * @param {function} fn
	 */
	onDialRotate(fn) {
		if (!fn) {
			console.error(
				'A callback function for the onDialRotate event is required for onDialRotate.'
			);
		}
		const off = this.off[Events.dialRotate] = this.on(`${this.UUID}.${Events.dialRotate}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the onDialPress event, which fires when a SD+ dial was pressed or released
	 * @param {function} fn
     * * @deprecated Use onDialUp and onDialDown instead
	 */
	onDialPress(fn) {
		if (!fn) {
			console.error(
				'A callback function for the onDialPress event is required for onDialPress.'
			);
		}
		const off = this.on(`${this.UUID}.${Events.dialPress}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

    /**
	 * Registers a callback function for the onDialUp event, which fires when a SD+ dial was pressed or released
	 * @param {function} fn
	 */
	onDialUp(fn) {
		if (!fn) {
			console.error(
				'A callback function for the onDialUp event is required for onDialPress.'
			);
		}
		const off = this.on(`${this.UUID}.${Events.dialUp}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

    /**
	 * Registers a callback function for the onDialDown event, which fires when a SD+ dial was pressed or released
	 * @param {function} fn
	 */
	onDialDown(fn) {
		if (!fn) {
			console.error(
				'A callback function for the onDialDown event is required for onDialPress.'
			);
		}
		const off = this.on(`${this.UUID}.${Events.dialDown}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}

	/**
	 * Registers a callback function for the touchTap event, which fires when a SD+ touch panel was touched quickly
	 * @param {function} fn
	 */
	onTouchTap(fn) {
		if (!fn) {
			console.error(
				'A callback function for the onTouchTap event is required for onTouchTap.'
			);
		}
		const off = this.on(`${this.UUID}.${Events.touchTap}`, (jsn) => fn(jsn));
        this.off.push(off);

		return this;
	}
}

const Action = ELGSDAction;

export { Action, ELGSDAction };
