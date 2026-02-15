export interface DashboardSummary {
    welcomeMessage: string;
    attendancePercentage: number;
    cgpa: number;
    pendingAssignmentsCount: number;
    pendingFeesCount: number;
}

export interface ChartData {
    labels: string[];
    datasets: {
        data: number[];
        label: string;
        backgroundColor?: string | string[];
        borderColor?: string | string[];
        borderWidth?: number;
    }[];
}

export interface Alert {
    type: 'danger' | 'warning' | 'info' | 'success';
    message: string;
    icon: string; // Material icon name
}

export interface Notice {
    title: string;
    date: string;
    category: string;
    important: boolean;
}

export interface TimetableItem {
    time: string;
    subject: string;
    room?: string;
}
