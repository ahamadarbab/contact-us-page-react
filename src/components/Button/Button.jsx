import React from 'react'
import styles from './Button.module.css';

function Button({ isOutline, text, icon, ...rest }) {

    // const { isOutline, text, icon } = props;

  return (
    <button {...rest} className={isOutline ? styles.outline_btn : styles.primary_btn}>
        {icon}
        {text}
    </button>
  )
}

export default Button