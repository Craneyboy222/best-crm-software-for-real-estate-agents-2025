import Queue from 'bull';

// Queue service with job processing
const jobQueue = new Queue('jobQueue');

jobQueue.process(async (job) => {
  console.log('Processing job:', job.data);
  // Process job data here
});

export class QueueService {
  static async addJob(data: any) {
    try {
      await jobQueue.add(data);
    } catch (error) {
      console.error('Error adding job to queue:', error);
      throw new Error('Queue add failed');
    }
  }
}