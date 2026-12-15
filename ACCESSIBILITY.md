# Accessibility Statement and Policy

## Atlas Sanctum

**Technology for Everyone. Intelligence Without Barriers. Human Flourishing Without Exclusion.**

## 1. Our Commitment

Atlas Sanctum is committed to building accessible, inclusive and usable digital infrastructure that respects human dignity and enables people with different abilities, circumstances, backgrounds and levels of technical experience to participate meaningfully.

We believe access to information, scientific knowledge, institutional services and technological opportunities should not be unnecessarily restricted by disability, device limitations, geographic location, connectivity or socioeconomic circumstances.

Accessibility is a fundamental part of our commitment to human flourishing.

Our systems should empower people to understand information, participate in decisions, access services and contribute to the communities and institutions they belong to.

We recognize that accessibility is not a one-time achievement. It is an ongoing responsibility involving research, design, engineering, content creation, testing and community participation.

## 2. Accessibility Standards

Atlas Sanctum uses the **Web Content Accessibility Guidelines (WCAG) 2.2 Level AA** as its primary accessibility target.

WCAG is organized around four foundational principles:

| Principle | Meaning | Atlas Sanctum commitment |
|---|---|---|
| Perceivable | Information must be available through different senses. | Provide understandable text, visual alternatives and accessible multimedia. |
| Operable | Interfaces must be usable through different interaction methods. | Support keyboard navigation, assistive technologies and alternative input methods. |
| Understandable | Information and interfaces must be clear and predictable. | Use consistent navigation, plain language and understandable instructions. |
| Robust | Content must work with different browsers and assistive technologies. | Use semantic, standards-based and interoperable technologies. |

Our target is WCAG 2.2 AA across applicable web interfaces and user journeys.

We do not claim complete WCAG conformance or independent accessibility certification at this time. Conformance will require systematic testing and remediation against the applicable success criteria.

Reference:
https://www.w3.org/TR/WCAG22/

## 3. Who We Design For

Accessibility must consider the different ways people interact with technology.

Our design and engineering practices seek to accommodate people with:

### Visual Disabilities

- Blindness.
- Low vision.
- Colour vision deficiencies.
- Sensitivity to brightness and contrast.
- Difficulty distinguishing visual information.

### Hearing Disabilities

- Deafness.
- Partial hearing loss.
- Difficulty understanding audio content.
- Dependence on captions, transcripts and visual notifications.

### Motor and Physical Disabilities

- Limited mobility.
- Reduced fine motor control.
- Difficulty using a mouse or touch interface.
- Dependence on keyboards, switches, voice control or alternative input devices.

### Cognitive and Learning Disabilities

- Dyslexia.
- Attention-related difficulties.
- Memory limitations.
- Language-processing difficulties.
- Learning disabilities.
- Cognitive fatigue.

### Speech Disabilities

- Speech impairments.
- Difficulty using speech-based interfaces.
- Dependence on alternative communication methods.

### Situational and Environmental Barriers

Accessibility also matters to people who:

- Use older or low-powered devices.
- Access the internet through limited connectivity.
- Work in noisy or visually challenging environments.
- Use shared or public devices.
- Have limited digital literacy.
- Access services through mobile devices.
- Need information in languages other than English.

Accessibility must accommodate diverse circumstances rather than assume a single ideal user or computing environment.

## 4. Accessible Design Principles

### 4.1 Semantic and Inclusive Interfaces

We encourage the use of semantic HTML and accessible interface structures.

Contributors should:

- Use appropriate HTML elements.
- Provide meaningful page titles.
- Maintain logical heading hierarchies.
- Identify page landmarks.
- Use descriptive link text.
- Associate form labels with their controls.
- Provide accessible names for interactive components.
- Avoid unnecessary complexity in navigation.
- Ensure interfaces communicate their purpose clearly.

Custom interactive components must expose their roles, names, states and available interactions to assistive technologies.

### 4.2 Keyboard Accessibility

All essential interface functionality should be accessible without requiring a mouse.

Interfaces should:

- Support logical keyboard navigation.
- Provide visible focus indicators.
- Avoid keyboard traps.
- Preserve meaningful focus order.
- Support accessible menus, dialogs and forms.
- Allow users to dismiss overlays and dialogs.
- Return focus appropriately after interactions.
- Avoid requiring precise pointer movements.

Keyboard accessibility should be tested manually rather than assumed from the use of a particular component library.

### 4.3 Screen Reader Compatibility

Interfaces should work appropriately with commonly used screen readers and browser accessibility APIs.

Contributors should:

- Provide meaningful alternative text for informative images.
- Mark purely decorative imagery appropriately.
- Use semantic tables and headings.
- Ensure form controls have understandable labels.
- Communicate validation errors.
- Announce important dynamic updates where appropriate.
- Ensure interactive elements expose their current state.

Avoid using ARIA where standard semantic HTML already provides the required accessibility.

### 4.4 Colour and Contrast

Colour must never be the only way information is communicated.

We aim to:

- Maintain sufficient foreground and background contrast.
- Use visual indicators alongside colour-coded states.
- Distinguish errors, warnings and successes through text or recognizable symbols.
- Ensure charts and graphs remain understandable without colour perception.
- Preserve readability across different display conditions.

Interface components should be evaluated against the applicable WCAG contrast and non-text contrast requirements.

### 4.5 Typography and Readability

Content should be easy to read and understand.

We encourage:

- Clear typography.
- Appropriate text sizing.
- Readable line lengths.
- Adequate spacing.
- Logical content grouping.
- Meaningful headings.
- Consistent terminology.
- Plain-language explanations.
- Responsive text resizing.

Users should be able to increase text size and adjust display preferences without losing essential information or functionality.

### 4.6 Motion and Interaction

Interfaces should avoid unnecessary motion, flashing content and distracting animation.

Where motion is used:

- Respect operating-system reduced-motion preferences.
- Avoid unnecessary continuous animation.
- Provide controls for moving content where appropriate.
- Avoid content that could trigger photosensitive reactions.
- Ensure important information is not communicated exclusively through animation.

## 5. Accessibility Across Atlas Sanctum Systems

Accessibility must extend beyond the public website into the institutional intelligence infrastructure we are developing.

### 5.1 Public Web Interfaces

Our Next.js and React interfaces should prioritize:

- Responsive layouts.
- Semantic page structures.
- Keyboard navigation.
- Screen reader compatibility.
- Accessible forms.
- Readable content.
- Consistent navigation.
- Accessible notifications and error handling.

### 5.2 Institutional Workspaces

Institutional users may interact with organizational records, project information, evidence, decisions and execution workflows.

These interfaces should:

- Make permissions and available actions understandable.
- Clearly distinguish read-only and editable information.
- Explain validation failures.
- Provide accessible ways to review records.
- Support keyboard access to project workflows.
- Preserve information hierarchy.
- Avoid relying on visual presentation alone to communicate important states.

### 5.3 Geospatial Intelligence

Maps and geospatial interfaces can create significant accessibility barriers.

Atlas Sanctum aims to provide alternatives to purely visual spatial interaction.

Where appropriate, geospatial features should support:

- Textual descriptions of locations.
- Searchable location lists.
- Accessible tables of spatial information.
- Keyboard-accessible controls.
- Clear descriptions of geographic relationships.
- Alternative representations of mapped data.
- Understandable legends and symbols.
- Textual explanations of significant findings.

A map should not be the only way a user can access essential geographic information.

### 5.4 Data Visualization and Research

Scientific and institutional information must remain understandable to people who cannot interpret visual charts.

Data visualizations should provide:

- Descriptive titles.
- Explanations of relevant measurements.
- Accessible labels.
- Textual summaries.
- Alternative data tables where appropriate.
- Definitions of technical terminology.
- Explanations of uncertainty and limitations.

Important information must not be communicated exclusively through graphical representations.

### 5.5 AI and Decision Intelligence

AI-generated information should be understandable, reviewable and accessible.

We aim to ensure that:

- Outputs are structured and readable.
- Technical terminology is explained where necessary.
- Evidence and uncertainty are communicated clearly.
- Alternative representations of information are supported.
- Automated notifications are accessible.
- Users can review important outputs without relying on visual cues alone.
- Human authorization workflows remain understandable.

AI systems should not introduce additional accessibility barriers through inaccessible interfaces or unnecessarily complex interactions.

### 5.6 Research and Documentation

Project documentation, technical specifications and research publications should prioritize:

- Structured headings.
- Descriptive links.
- Accessible tables.
- Text alternatives for figures.
- Understandable language.
- Properly identified languages.
- Accessible document formats.
- Reproducible and well-documented methodologies.

## 6. Connectivity, Devices and Digital Inclusion

We recognize that accessibility extends beyond individual interface components.

People access technology under very different infrastructural conditions.

Atlas Sanctum prioritizes:

### Low-Bandwidth Accessibility

- Minimize unnecessary network requests.
- Optimize images and other media.
- Avoid unnecessarily large application bundles.
- Communicate loading states.
- Handle unreliable connections gracefully.
- Avoid making essential information dependent on continuous high-speed connectivity.

### Mobile Accessibility

- Support responsive layouts.
- Provide usable touch interfaces.
- Avoid horizontal scrolling for essential content where possible.
- Ensure readable text.
- Maintain accessible navigation on smaller screens.
- Support different device capabilities.

### Offline and Intermittent Connectivity

Where operational requirements justify it, we aim to develop:

- Graceful failure states.
- Resumable workflows.
- Appropriate locally available information.
- Synchronization safeguards.
- Clear communication about unsynchronized changes.

Offline availability must not be represented as an existing capability unless implemented and verified.

### Digital Literacy

Interfaces should help users understand what actions are available and what their consequences may be.

We encourage:

- Clear instructions.
- Contextual explanations.
- Helpful error messages.
- Predictable navigation.
- Avoidance of unnecessary technical jargon.
- Accessible onboarding experiences.

## 7. Language and Cultural Inclusion

Atlas Sanctum recognizes that language is a significant accessibility consideration.

Our long-term direction includes interfaces and information resources that accommodate linguistic diversity.

We encourage:

- Clear and uncomplicated English.
- Appropriate language identification.
- Localization-ready interfaces.
- Respectful translations.
- Contextually understandable terminology.
- Consideration of local languages and communication practices.
- Avoidance of cultural assumptions in interface design.

Machine-generated translations should not be treated as authoritative without suitable review, especially when communicating important institutional, humanitarian or safety information.

## 8. Accessible Contribution Practices

Accessibility is a shared responsibility across engineering, research, design and documentation.

Contributors should consider accessibility before implementation rather than treating it as a final review step.

### Design Contributions

Designers should consider:

- Contrast and readability.
- Keyboard interaction.
- Responsive layouts.
- Visual hierarchy.
- Focus visibility.
- Accessible states and feedback.
- Motion sensitivity.
- Screen reader interpretation.

### Engineering Contributions

Engineers should consider:

- Semantic HTML.
- Accessible component behavior.
- Keyboard functionality.
- Appropriate ARIA attributes.
- Form validation and error communication.
- Focus management.
- Reduced-motion support.
- Responsive and resilient layouts.

### Documentation Contributions

Documentation authors should consider:

- Logical heading structures.
- Descriptive links.
- Alternative text.
- Readable tables.
- Clear explanations.
- Accessible Markdown and document structures.

### Research Contributions

Researchers should consider:

- Accessibility of research materials.
- Inclusiveness of participant selection.
- Alternative formats for presenting findings.
- Language accessibility.
- Representation of people with disabilities in research methodology.

All contributors are expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## 9. Accessibility Testing and Quality Assurance

Accessibility must be validated through a combination of automated tools, manual testing and feedback from users.

No single testing tool can establish complete accessibility.

### Automated Testing

We encourage the use of appropriate tools, including:

- axe-core.
- Lighthouse accessibility audits.
- eslint-plugin-jsx-a11y.
- Browser accessibility inspection tools.
- Automated checks integrated into development workflows.

### Manual Testing

Contributors should test:

- Keyboard-only navigation.
- Focus visibility and sequence.
- Screen reader interaction.
- Form labels and validation messages.
- Dialog and menu behavior.
- Responsive layouts.
- Browser zoom and text resizing.
- Reduced-motion preferences.
- Error and loading states.

### Assistive Technology Testing

Where practical, validate important workflows using combinations of:

- NVDA.
- VoiceOver.
- TalkBack.
- Browser-native accessibility features.
- Speech-input and alternative-input tools.

Testing should consider representative desktop and mobile experiences.

### Human Evaluation

Automated testing is not a substitute for accessibility testing involving people with disabilities.

We welcome feedback, usability studies and collaboration with accessibility practitioners.

## 10. Reporting Accessibility Issues

Accessibility issues are treated as legitimate product and engineering issues.

You can report a problem through:

[GitHub Issues](https://github.com/ObiwanKenobee/atlas-sanctum-ym/issues)

When reporting an accessibility issue, please include:

1. The affected page or component.
2. A description of the barrier.
3. The expected accessible behavior.
4. The browser and operating environment, where relevant.
5. The assistive technology involved, if applicable.
6. Reproduction steps.
7. Screenshots or recordings where useful and safe.

Examples of reportable issues include:

- A button cannot be accessed using a keyboard.
- A form has missing or ambiguous labels.
- Screen readers cannot identify an interactive control.
- Text has insufficient contrast.
- A map has no textual alternative.
- A dialog prevents keyboard users from navigating.
- Essential content disappears when text is enlarged.
- An error is communicated only through colour.

Please avoid including sensitive personal or medical information in public reports.

For accessibility concerns that should not be published publicly, contact:

**eugeneochako@gmail.com**

For security vulnerabilities, follow the separate [Security Policy](SECURITY.md).

## 11. Accessibility Roadmap

Accessibility is an ongoing development responsibility.

Our intended improvement areas are:

### Foundation

- Establish accessibility standards for new interface work.
- Review semantic HTML and page structures.
- Introduce accessible component patterns.
- Evaluate keyboard navigation.
- Improve form labeling and error feedback.

### Application Accessibility

- Evaluate public pages and institutional workspaces.
- Review responsive behavior.
- Improve screen reader compatibility.
- Review data tables and visualizations.
- Address identified contrast and interaction issues.

### Testing and Assurance

- Integrate automated accessibility checks.
- Establish repeatable manual testing procedures.
- Include accessibility in pull request reviews.
- Develop accessibility regression tests.
- Engage people with disabilities in usability evaluation where feasible.

### Continuous Improvement

- Prioritize issues according to their impact.
- Document accessibility decisions.
- Track remediation.
- Review new functionality before release.
- Update this policy as capabilities and requirements evolve.

These are development objectives, not claims that the milestones have already been completed.

## 12. Known Limitations and Conformance

Atlas Sanctum is an evolving open-source project.

We recognize that:

- Accessibility has not yet been independently audited across the complete application.
- Automated testing does not establish WCAG conformance.
- Assistive technology behavior may vary across browsers and devices.
- Third-party integrations may introduce accessibility limitations outside our direct control.
- Some geospatial and data-intensive experiences require additional accessibility design and evaluation.

We will seek to identify these limitations, communicate them honestly and address them through ongoing development.

We do not claim that every feature or deployment currently conforms to WCAG 2.2 AA.

## 13. Accessibility Contact

We welcome accessibility questions, recommendations and collaboration.

**Atlas Sanctum**

Email: eugeneochako@gmail.com

Repository:
https://github.com/ObiwanKenobee/atlas-sanctum-ym

Project website:
https://www.atlassanctum.me/

For technical contributions:
[CONTRIBUTING.md](CONTRIBUTING.md)

For security concerns:
[SECURITY.md](SECURITY.md)

For community participation:
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## 14. Our Shared Responsibility

Accessibility is inseparable from our commitment to human dignity.

We are building systems intended to help institutions understand reality, allocate resources responsibly, coordinate meaningful action and improve human and ecological wellbeing.

These systems cannot fulfil their purpose if the people they are intended to serve are excluded by the way they are designed.

We therefore commit to treating accessibility as an essential engineering, research, governance and stewardship responsibility.

**Technology should expand human capability, not create unnecessary barriers to participation.**

**Designed for people. Open to everyone. Directed toward human flourishing.**

---

*This policy is maintained as part of the Atlas Sanctum open-source governance documentation and will evolve alongside the project's technical architecture, accessibility testing and community feedback.*
