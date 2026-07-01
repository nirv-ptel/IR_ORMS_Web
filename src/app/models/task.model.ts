// Task Module Model

export interface TaskItem {
  taskId: string;
  category: string;
  description: string;
  responsibleOfficer: string;
  executingOfficer: string;
  targetDate: string;
  remark: string;
  status: 'Pending' | 'Completed';
}
