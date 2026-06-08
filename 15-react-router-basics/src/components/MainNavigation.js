
import { NavLink } from "react-router-dom";

import classes from './MainNavigation.module.css';

export default function MainNavigation() {
    return (
        <>
            <header className={classes.header}>
                <nav>
                    <ul className={classes.list}>
                        <li>
                            <NavLink
                                to='/'
                                className={({ isActive }) => isActive ? classes.active : undefined}
                                end // not needed in newer version of react-router. but still it's a good practice for exact matching of active link. I mean without this end prop too, only one element is active in latest versions of react-routers, but in old versions, this was mandatory.
                            >
                                Home
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to='/products'
                                className={({ isActive }) => isActive ? classes.active : undefined}
                                end
                            >
                                Products
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    )
}
