function customRender(reactElement , container){
    /*
    //(setAttribute me agr or bhi attribute hote to code bullky dikhta , isliye ham loop ka use krege )//


    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    domElement.setAttribute('href', reactElement.props.href)
    domElement.setAttribute('target', reactElement.props.target)
    
    container.appendChild(domElement)

    */

    // loops ka use kreke ab ham code likhege 

    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    for(let prop in reactElement.props){
        if(prop === 'children')continue 
        // phle log props ke ander he children rakh dete the isliye ye condition lagaye hai 
        domElement.setAttribute(prop, reactElement.props[prop] )

        container.appendChild(domElement)

    }

}

const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank',
    },
    children: 'click me to visit google',
}

const mainContainer = document.querySelector("#root");

customRender(reactElement , mainContainer);