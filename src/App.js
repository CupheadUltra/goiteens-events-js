import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import PageBoard from './components/PageBoard';
import events from './data/upcoming-events.json';

import { FaMapMarkerAlt, FaUserAlt, FaCalendarAlt, FaRegClock } from 'react-icons/fa';

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Segoe UI", Roboto, "Helvetica Neue", Arial;
    background: #e9eef3;
    color: #1a232b;
  }
`;

const AppWrapper = styled.div`
  padding: 28px;
  display: flex;
  justify-content: center;
`;

const BoardShell = styled.div`
  width: 100%;
  max-width: 1100px;
  background: #f6f9fb;
  padding: 18px;
  box-shadow: 0 0 0 6px rgba(0,0,0,0.03) inset;
`;

function App() {
  const icons = {
    location: FaMapMarkerAlt,
    speaker: FaUserAlt,
    calendar: FaCalendarAlt,
    clock: FaRegClock
  };

  return (
    <>
      <GlobalStyle />
      <AppWrapper>
        <BoardShell>
          <PageBoard events={events} icons={icons} />
        </BoardShell>
      </AppWrapper>
    </>
  );
}

export default App;
