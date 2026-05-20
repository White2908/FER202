import React from "react";

export default function MyProfile(props) {
    return (
        <>
            <h1>My Profile</h1>
            <img
                src={props.avatar.src}
                alt={props.avatar.alt}
            />
        </>
    )
}

const mySubjects = [
    "ReactJS",
    "React Native",
    "Node.js",
    "Java",
]

const subjectsList = [
    {
        id: 1,
        title: "React Native",
    },
    {
        id: 2,
        title: "ReactJS",
    },
    {
        id: 3,
        title: "Java",
    }
]

export function MySubjects() {
    const Subjects = mySubjects.map((subject, i) => <li key={i}>{subject}</li>)
    const ReactSubjects = subjectsList.filter((subject) => subject.title.toLowerCase().includes("react"));
    const sList = ReactSubjects.map((s, i) => <li key={s.id}>{s.title}</li>)
    return (
        <>
            <h1>My Subjects</h1>
            <ul>{Subjects}</ul>
            <h1>React Subjects</h1>
            <ul>{sList}</ul>
        </>
    )
}