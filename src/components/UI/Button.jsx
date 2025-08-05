export default function Button({ children, textOnly, className, iconOnly, ...props }) {
    // Detectar si solo se está usando un ícono
    let cssClasses = textOnly ? 'text-button' : 'button';
    cssClasses += ' ' + className;

    // Si el botón contiene solo un ícono, aplicar una clase específica para íconos
    if (iconOnly) {
        cssClasses += ' icon-button';
    }

    return (
        <button className={cssClasses} {...props}>
            {children}
        </button>
    );
}
