import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import Event from './Event';

const Header = styled.h1`
  margin: 0 0 18px 0;
  padding: 10px 14px;
  background: #dbeefc;
  border-radius: 6px;
  text-align: center;
  font-size: 20px;
  color: #0b3a66;
  border: 2px solid rgba(11,58,102,0.12);
`;

const Grid = styled.div`
  background: #dfe9ee;
  padding: 20px;
  border-radius: 6px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 22px;
`;

function PageBoard({ events, icons }) {
  return (
    <div>
      <Header>24th Core Worlds Coalition Conference</Header>
      <Grid>
        {events.map((ev, idx) => (
          <Event
            key={`${ev.name}-${idx}`}
            name={ev.name}
            start={ev.time.start}
            end={ev.time.end}
            location={ev.location}
            speaker={ev.speaker}
            icons={icons}
          />
        ))}
      </Grid>
    </div>
  );
}

PageBoard.propTypes = {
  events: PropTypes.arrayOf(PropTypes.object).isRequired,
  icons: PropTypes.object
};

export default PageBoard;
