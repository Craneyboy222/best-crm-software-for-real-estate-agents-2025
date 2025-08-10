import React from 'react';
import { TimePicker as AntTimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment | null;
  onChange: (time: moment.Moment | null, timeString: string) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return <AntTimePicker value={value} onChange={onChange} className={className} aria-label="Time Picker" />;
};

export default TimePicker;