namespace Subjects {
    export interface TeacherInterface {
        firstName: string;
        lastName: string;
    }

    export interface Teacher extends TeacherInterface { }
}
