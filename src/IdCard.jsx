export const IdCard = ({studentName, id, course, children}) => {
    return (
        <>
            <h3>Student Name: {studentName}</h3>
            <h5>Student ID No: {id}</h5>
            <p>{course}</p>
            {children}
        </>
    )
}