import React from 'react'

export default function Tabs({ children, buttons,ButtonsContainer= "menu" }) {
  // let ButtonsContainer = buttonsContainer;
  return (
    <>
      <ButtonsContainer>
        {buttons}
      </ButtonsContainer>
      {children}
    </>
  )
}
