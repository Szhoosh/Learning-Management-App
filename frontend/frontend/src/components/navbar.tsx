//components.js

import {Link} from 'react-router-dom'

const NavButton = ({ text, page }: { text: string; page: string }) => {
  return (
    <Link to={page} className="Button">
      {text}
    </Link>
  );
};


const Navigator = () =>{
    return(
        <div className="Navigator">
            <NavButton page="/homepage" text="Home"/>
            <NavButton page="/profile" text="Profile"/>
        </div>
    )
}

export default Navigator