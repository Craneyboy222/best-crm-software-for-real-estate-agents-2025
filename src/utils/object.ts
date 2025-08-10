/* Object utilities */

import { cloneDeep, isEqual } from 'lodash';

/**
 * Deeply clones an object to ensure immutability.
 * @param obj - The object to clone.
 * @returns A deep clone of the object.
 */
export function deepClone<T>(obj: T): T {
  return cloneDeep(obj);
}

/**
 * Compares two objects for deep equality.
 * @param obj1 - The first object to compare.
 * @param obj2 - The second object to compare.
 * @returns True if objects are deeply equal, false otherwise.
 */
export function deepEqual<T>(obj1: T, obj2: T): boolean {
  return isEqual(obj1, obj2);
}

/**
 * Safely merges two objects.
 * @param target - The target object.
 * @param source - The source object.
 * @returns A new object with merged properties.
 */
export function mergeObjects<T, U>(target: T, source: U): T & U {
  return { ...deepClone(target), ...deepClone(source) };
}