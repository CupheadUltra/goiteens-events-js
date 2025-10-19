import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const Card = styled.article`
  background: linear-gradient(180deg, #ffe8d9 0%, #ffead8 100%);
  border: 2px solid #e2a87a;
  border-radius: 8px;
  padding: 14px;
  box-shadow: 0 2px 0 rgba(0,0,0,0.03);
`;

const Title = styled.h2`
  margin: 0 0 10px 0;
  font-size: 16px;
  color: #2f2f2f;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 14px;
`;

const IconWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
`;

const MetaText = styled.span`
  color: #333;
`;

const TimeBlock = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  margin-top: 6px;
  font-size: 13px;
  color: #1b1b1b;
`;

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
}

function Event({ name, start, end, location, speaker, icons }) {
  const LocationIcon = icons && icons.location ? icons.location : null;
  const SpeakerIcon = icons && icons.speaker ? icons.speaker : null;
  const CalendarIcon = icons && icons.calendar ? icons.calendar : null;
  const ClockIcon = icons && icons.clock ? icons.clock : null;

  return (
    <Card>
      <Title>{name}</Title>

      <Row>
        <IconWrapper>{LocationIcon ? <LocationIcon /> : null}</IconWrapper>
        <MetaText>{location}</MetaText>
      </Row>

      <Row>
        <IconWrapper>{SpeakerIcon ? <SpeakerIcon /> : null}</IconWrapper>
        <MetaText>{speaker}</MetaText>
      </Row>

      <Row>
        <IconWrapper>{CalendarIcon ? <CalendarIcon /> : null}</IconWrapper>
        <MetaText>{formatDate(start)}</MetaText>
      </Row>

      <TimeBlock>
        <div style={{display:'flex', alignItems:'center', gap:8}}>
          <IconWrapper>{ClockIcon ? <ClockIcon /> : null}</IconWrapper>
          <span>{(() => {
            const diff = (new Date(end) - new Date(start)) / (1000*60); // minutes
            const hours = Math.floor(diff / 60);
            const minutes = Math.round(diff % 60);
            return `${hours > 0 ? hours + 'h' : ''}${hours > 0 && minutes > 0 ? ' ' : ''}${minutes > 0 ? minutes + 'm' : ''}`;
          })()}</span>
        </div>
      </TimeBlock>
    </Card>
  );
}

Event.propTypes = {
  name: PropTypes.string.isRequired,
  start: PropTypes.string.isRequired,
  end: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  speaker: PropTypes.string.isRequired,
  icons: PropTypes.shape({
    location: PropTypes.elementType,
    speaker: PropTypes.elementType,
    calendar: PropTypes.elementType,
    clock: PropTypes.elementType
  }).isRequired
};

export default Event;
