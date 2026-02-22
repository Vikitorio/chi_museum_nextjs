import ControlBar from "../../components/ControlBar/ControlBar";
import NotificationDisplayer from "../../components/NotificationDisplayer/NotificationDisplayer";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <ControlBar />
            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    marginTop: "64px",
                    padding: "20px 0",
                    width: "100%",
                }}
            >
                <NotificationDisplayer />
                {children}
            </div>
        </>
    );
};

export default UserLayout;
