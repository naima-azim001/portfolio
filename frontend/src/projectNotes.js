// Content for the extra sections on a project page. Edit this file; no backend change needed.
// Keys are project slugs. A section only appears once it has at least one entry,
// and the board button only appears once boardUrl is filled in.

export const projectNotes = {
  'pinn-gearbox-digital-twin': {
    // Paste the address of your hosted visualization board here.
    boardUrl: '',
    boardNote:
      'Replays recorded SGFDS vibration data window by window and shows the predicted condition. It does not use live sensors.',

    // Mistakes made during development.
    mistakes: [
      {
        title: "I assumed the gear tooth count",
        detail: "I initially needed the tooth count to calculate gear mesh frequency (GMF) and Hertzian stress, but I assumed its value rather than verifying it. That made the resulting physics-based quantities dependent on an unverified assumption. I eventually removed these quantities from the final methodology rather than presenting them as established physical measurements.",
      },
      {
        title: "My implementation did not match my methodology",
        detail: "An earlier version of my paper described a physics loss based on GMF energy and Hertzian stress, while the implementation used a kurtosis-consistency penalty. The discrepancy forced me to revisit the relationship between the equations, the actual training code, and the claims in the manuscript. I subsequently revised the methodology to reflect the implemented PI-SCNN approach.",
      },
      {
        title: "My draft contained claims I could not substantiate",
        detail: "Some reported numbers could not be traced to experimental results, architecture descriptions did not match the implementation, and references contained errors. I had to audit the manuscript against the actual code, experiments, and source publications over several revision rounds.",
      },
      {
        title: "The dashboard reconstructed the model incorrectly",
        detail: "I initially tried to load weights from a custom PINN model into a standard Sequential model. The architectures were not compatible, so weight loading failed. I corrected this by recreating the custom model architecture and building it before loading its trained weights.",
      },
      {
        title: "My physics-inspired autoencoder experiment failed",
        detail: "The physics-inspired autoencoder did not produce a successful training result. Rather than presenting it as a successful contribution, I treated it as a negative experimental outcome and removed the obsolete approach from the final methodology.",
      },
    ],

    // Lessons learned from the research and development process.
    learned: [
      {
        title: "Declare every assumption",
        detail: "A proof of concept can use assumed values, but those assumptions must be explicitly documented. Their influence on the results must also be examined before making physical claims.",
      },
      {
        title: "Make the code match the equations",
        detail: "A model can train successfully and achieve high accuracy while implementing something different from what the paper describes. The equations, loss function, and actual training code must agree.",
      },
      {
        title: "Trace every number to an experiment",
        detail: "Every reported metric, figure, and performance claim must be reproducible from the actual experimental results. If I cannot trace a number to its source, it does not belong in the paper.",
      },
      {
        title: "A perfect score does not establish superiority",
        detail: "Seven classical classifiers also classified all 20 recordings correctly. A perfect classification score alone does not demonstrate that a more complex model is superior. The validation protocol, generalisation, physical justification, and limitations matter too.",
      },
      {
        title: "Prevent data leakage",
        detail: "Windows from the same recording are correlated. Splitting them randomly between training and testing can inflate performance. Recording-level grouping is essential for a more credible evaluation of generalisation.",
      },
      {
        title: "A dashboard must represent what the system actually does",
        detail: "Replaying recorded vibration data is not the same as monitoring a physical machine in real time. The dashboard must communicate its data source and capabilities honestly rather than imply live sensor integration.",
      },
      {
        title: "Negative experimental results are still results",
        detail: "An unsuccessful experiment should not be disguised as a successful contribution. It is better to report its limitations honestly and remove unsupported claims from the final methodology.",
      },
    ],
  },

  'sign-language-detection-app': {
    boardUrl: '',
    boardNote: '',
    
    mistakes: [
      {
        title: "I did not properly clean and preprocess my dataset",
        detail: "My dataset combined images collected from Kaggle with photographs I took myself. I did not sufficiently standardise, clean, and preprocess the images before training. Differences in image quality, backgrounds, lighting, and other characteristics affected data consistency and contributed to unreliable results.",
      },
      {
        title: "I did not consult my supervisor early enough",
        detail: "I spent too much time experimenting with training approaches without first discussing the most appropriate methodology with my supervisor. This led to avoidable trial and error, wasted development time, and several inaccurate results. Seeking guidance earlier would have helped me establish a more suitable training strategy and avoid repeating unsuccessful experiments.",
      },
    ],

    learned: [
      {
        title: "Report more than accuracy",
        detail: "Precision, recall, mAP and a confusion matrix give a clearer picture of a detection model.",
      },
      {
        title: "Compare models on several things",
        detail: "When accuracy is close, speed, model size and performance on a phone help to decide.",
      },
      {
        title: "State the limits clearly",
        detail: "Recognising number signs is a first step, not full sign language translation.",
      },
    ],
  },
}