import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { notecontext } from "../context/DataFetching";

function Logout({ setlogout }) {
  const { mode } = useContext(notecontext);
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("loginDetails");
    setlogout(false);
    navigate("/login");
  };
  return (
    <>
      <div className="backdrop"></div>
      <div className={`${mode === "light" ? "light" : "dark"}`}>
        <div className="overlay-dark">
          <div className="modal-content">
            <div className="alert">
              <div className="alert-msg-dark">
                Are you sure you want to logout ?
              </div>
              <div className="btn-grp">
                <button
                  onClick={() => setlogout(false)}
                  type="button"
                  className="btn-red"
                >
                  Cancle
                </button>
                <button
                  onClick={logoutHandler}
                  type="button"
                  className="btn-blue"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Logout;
