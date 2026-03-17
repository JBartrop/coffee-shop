import React from 'react';
import {
  isRouteErrorResponse,
  Link,
  useNavigate,
  useRouteError,
} from 'react-router-dom';

const Error: React.FC = () => {
  const navigate = useNavigate();
  const error = useRouteError();

  const errorMessage = '404 unknown page error';

  if (isRouteErrorResponse(error)) {
    console.log(error.status);
  }

  return (
    <section className="w-screen max-w-325 h-screen flex justify-center text-center">
      <div className="  text-text h-auto max-[640px]:w-10/12 sm:w-1/2 m-auto rounded-xl ">
        {/* <div className="rightside h-full w-3/5 m-auto">
          <img
            src={'/error.png'}
            className="inset-0 w-full h-full object-cover"
          />
        </div> */}
        <h1 className="text-4xl text-destructive mb-4 ">
          Uh oh ! There was an error
        </h1>
        <p className="my-4">{errorMessage}</p>
        <div className="flex pb-3 text-center justify-center items-center">
          <p
            onClick={() => navigate(-1)}
            className="cursor-pointer text-white bg-primary font-bold hover:bg-primary/70 m-2 p-4 rounded-xl duration-300"
          >
            Go back
          </p>
          <p className="cursor-pointer text-white bg-primary font-bold hover:bg-primary/70 m-2 p-4 rounded-xl duration-300">
            <Link to="/">Go home</Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Error;
