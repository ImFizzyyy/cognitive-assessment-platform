# Cognitive Assessment Platform

A web-based cognitive assessment platform designed to digitize physician-supervised cognitive testing workflows and reduce reliance on traditional paper-based assessments.

## Overview

This project aims to provide a digital environment where healthcare professionals can administer cognitive assessments, review patient responses, record clinical observations, and track assessment history over time.

The platform follows a hybrid scoring approach:

- Automatic scoring for tasks that can be reliably evaluated by the system
- Physician review and score confirmation for tasks requiring clinical judgement
- Final score calculation based on confirmed results

The goal is to create an assessment assistant that improves convenience, reduces manual calculation errors, and supports long-term patient monitoring.

## Objectives

- Digitize paper-based cognitive assessment workflows
- Improve convenience for physicians and patients
- Reduce manual scoring and calculation errors
- Store assessment history for longitudinal tracking
- Support multimedia-based responses such as drawings and voice recordings
- Provide structured reports for physician review

## Features

## Patient Management

- Create and manage patient profiles
- Store patient information and assessment history
- Allow multiple assessments over time
- Review previous assessment results

Patient information may include:

- Name
- Date of birth
- Age
- Gender
- Education level
- Diagnosis information

## Cognitive Assessment Modules

The platform is designed to support multiple cognitive assessment sections.

### Visuospatial / Executive Function

Includes tasks such as:

- Trail Making
- Shape copying
- Clock drawing

The system can capture:

- Patient drawings
- Drawing process
- Completion time
- Errors and performance data

Doctor review is supported for tasks requiring clinical judgement.

### Naming

Includes image-based naming tasks where patients identify presented objects.

### Memory

Includes:

- Word encoding
- Delayed recall

The system supports:

- Displaying memory items
- Recording recall responses
- Scoring free recall
- Supporting physician review for cue-based responses

### Attention

Includes tasks such as:

- Digit span forward
- Digit span backward
- Letter recognition tasks
- Serial subtraction tasks

### Language

Includes:

- Sentence repetition
- Verbal fluency tasks

The platform supports voice recording for physician review.

### Abstraction

Includes similarity reasoning tasks.

### Orientation

Includes assessment of:

- Date
- Month
- Year
- Day
- Location
- City

## Scoring System

The platform uses a human-in-the-loop scoring approach.

Workflow:

Patient completes assessment
        ↓
System generates automatic scores where possible
        ↓
Physician reviews responses and results
        ↓
Physician confirms or modifies scores
        ↓
Final scores are calculated
        ↓
Assessment report is generated

The system does not replace clinical judgement. Physician review remains the final authority for tasks requiring interpretation.

## Reports and Data Visualization

The platform provides:

- Patient assessment reports
- Section-level scores
- Overall assessment scores
- Physician notes
- Assessment history tracking
- Performance trends over time

Possible visualizations include:

- Overall score progression
- Section score comparisons
- Longitudinal assessment trends

## Multimedia Support

The platform supports storing:

- Patient drawings
- Drawing process data
- Voice recordings
- Assessment-related files

These materials allow physicians to review patient responses before confirming scores.

## Technology Stack

### Frontend

- HTML
- CSS
- JavaScript

### Backend

- Python
- FastAPI (planned)

### Database

- PostgreSQL (planned)

### Storage

The system is designed to store:

- Patient records
- Assessment results
- Drawings
- Voice recordings
- Generated reports

## Project Structure

frontend/
├── pages/
├── assessments/
│   └── moca/
│       ├── visuospatial/
│       ├── naming/
│       ├── memory/
│       ├── attention/
│       ├── language/
│       ├── abstraction/
│       ├── orientation/
│       └── scoring/
├── components/
├── css/
└── js/

backend/
├── routes/
├── database/
├── services/
└── authentication/

data/
├── uploads/
├── exports/
└── database/

## Current Status

This project is currently under development.

Current development goals:

- Design the digital assessment workflow
- Build interactive assessment modules
- Implement patient management
- Develop physician review workflow
- Implement scoring and reporting systems

## Future Improvements

Planned improvements include:

- Secure authentication system
- Hospital-level user management
- Offline-first support with synchronization
- Database optimization
- PDF report generation
- Advanced data visualization
- Speech-to-text assistance
- Improved automated scoring methods
- Expanded cognitive assessment modules

## Development Considerations

The platform is designed with a modular structure so additional assessment modules can be added in the future without redesigning the entire system.

Each assessment section is developed independently while sharing common components such as:

- Patient management
- Scoring logic
- Reporting
- Data storage

## Disclaimer

This project is a software prototype designed to digitize cognitive assessment workflows based on standardized clinical assessments. It is not an official MoCA product or replacement for licensed MoCA administration.

Clinical use requires appropriate validation, authorization, and compliance with relevant medical software requirements.