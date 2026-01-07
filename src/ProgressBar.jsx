import { Card } from 'react-bootstrap';

const ProgressBar = ({
  progress = 0,
  title = "Total Progress",
  description,
  showPercentage = true,
  showDescription = true,
  cardStyle = {},
  cardBodyStyle = { padding: '24px' },
  titleStyle = {
    fontWeight: 'bold',
    fontSize: '18px',
    color: '#677a58'
  },
  percentageStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#677a58'
  },
  barContainerStyle = {
    width: '100%',
    height: '12px',
    backgroundColor: '#e9ecef',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  barFillStyle = {
    height: '100%',
    backgroundColor: '#677a58',
    transition: 'width 0.3s ease',
    borderRadius: '10px'
  },
  descriptionStyle = {
    fontSize: '14px',
    color: '#6c757d'
  },
  cardClassName = "",
  cardBodyClassName = "",
  titleClassName = "",
  percentageClassName = "",
  descriptionClassName = "",
  // Custom colors
  barColor,
  backgroundColor,
  titleColor,
  percentageColor,
  descriptionColor
}) => {
  // Ensure progress is between 0 and 100
  const normalizedProgress = Math.min(Math.max(0, Number(progress) || 0), 100);

  // Build styles with custom colors if provided
  const finalTitleStyle = {
    ...titleStyle,
    ...(titleColor && { color: titleColor })
  };

  const finalPercentageStyle = {
    ...percentageStyle,
    ...(percentageColor && { color: percentageColor })
  };

  const finalBarContainerStyle = {
    ...barContainerStyle,
    ...(backgroundColor && { backgroundColor })
  };

  const finalBarFillStyle = {
    ...barFillStyle,
    width: `${normalizedProgress}%`,
    ...(barColor && { backgroundColor: barColor })
  };

  const finalDescriptionStyle = {
    ...descriptionStyle,
    ...(descriptionColor && { color: descriptionColor })
  };

  const defaultCardStyle = {
    borderRadius: '16px',
    border: 'none',
    backgroundColor: '#fff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    ...cardStyle
  };

  return (
    <Card style={defaultCardStyle} className={cardClassName}>
      <Card.Body style={cardBodyStyle} className={cardBodyClassName}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className={`mb-0 ${titleClassName}`} style={finalTitleStyle}>
            {title}
          </h5>
          {showPercentage && (
            <span className={percentageClassName} style={finalPercentageStyle}>
              {normalizedProgress}%
            </span>
          )}
        </div>
        <div style={finalBarContainerStyle}>
          <div style={finalBarFillStyle}></div>
        </div>
        {showDescription && description && (
          <p className={`mt-2 mb-0 ${descriptionClassName}`} style={finalDescriptionStyle}>
            {description}
          </p>
        )}
      </Card.Body>
    </Card>
  );
};

export default ProgressBar;

