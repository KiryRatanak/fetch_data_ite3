type ButtonStyle ={
    name?: string;
    background: string;
}

export default function ButtonComponent({name, background}: ButtonStyle) {
    return (
        <button style={{backgroundColor: background}}>{name}</button>
    )
}