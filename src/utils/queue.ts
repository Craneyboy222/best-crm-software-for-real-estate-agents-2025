import { Queue } from 'bull';

const queue = new Queue('enterprise-queue');

export function addToQueue(data: any) {
    queue.add(data).catch(error => {
        console.error('Error adding to queue:', error);
    });
}

export function processQueue(callback: (job: any) => Promise<void>) {
    queue.process(async (job) => {
        try {
            await callback(job.data);
        } catch (error) {
            console.error('Error processing queue:', error);
        }
    });
}