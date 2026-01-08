export interface IStudentEntity {
    uuid: string;
    id: string;
    name: string;
    grade: string;
    classroom: string;
    school_id?: number | null;
    dni: number;
    }