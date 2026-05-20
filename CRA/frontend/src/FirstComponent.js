import MyProfile, {MySubjects} from "./MyProfile";


export default function FirstComponent() {
    // fragment <></>
    return (
        <div className="flex flex-col items-center justify-center h-full ">
            <MyProfile avatar={{
                src: "https://picsum.photos/200",
                alt: "My Profile"
            }}/>
            <MySubjects/>
        </div>
    )
}