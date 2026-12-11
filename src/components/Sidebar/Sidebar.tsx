import Input from "../Input/Input"

function Sidebar () {
    return (
        <aside>
            <span></span>
            <Input
             id='repo-search'
             placeholder='Find a repository'
             ariaLabel='Find a repository'
            />
            <nav>
             <ul>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
             </ul>
            </nav>
            <nav>
             <ul>
              <li></li>
             </ul>
            </nav>
        </aside>
    )
}

export default Sidebar;