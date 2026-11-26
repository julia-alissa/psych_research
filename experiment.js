/******************* 
 * Experiment *
 *******************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.5.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'experiment';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);



flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'stimuli.xlsx', 'path': 'stimuli.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var start_screenClock;
var start_button;
var start_text;
var start_mouse;
var trialClock;
var right_box;
var right_label;
var left_box;
var left_label;
var target_word;
var tracking_mouse;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "start_screen"
  start_screenClock = new util.Clock();
  start_button = new visual.Rect ({
    win: psychoJS.window, name: 'start_button', 
    width: [0.2, 0.1][0], height: [0.2, 0.1][1],
    ori: 0.0, 
    pos: [0, (- 0.4)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color((0.7569, 0.7098, 1.0000)), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  start_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'start_text',
    text: 'أبدأ',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'Arabic',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  start_mouse = new core.Mouse({
    win: psychoJS.window,
  });
  start_mouse.mouseClock = new util.Clock();
  // Initialize components for Routine "trial"
  trialClock = new util.Clock();
  right_box = new visual.Rect ({
    win: psychoJS.window, name: 'right_box', 
    width: [0.25, 0.12][0], height: [0.25, 0.12][1],
    ori: 0.0, 
    pos: [0.5, 0.4], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color((0.3255, 0.3255, 0.3255)), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  right_label = new visual.TextStim({
    win: psychoJS.window,
    name: 'right_label',
    text: 'أبيض',
    font: 'Arial',
    units: undefined, 
    pos: [0.5, 0.4], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'Arabic',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  left_box = new visual.Rect ({
    win: psychoJS.window, name: 'left_box', 
    width: [0.25, 0.12][0], height: [0.25, 0.12][1],
    ori: 0.0, 
    pos: [(- 0.5), 0.4], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color((0.3255, 0.3255, 0.3255)), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -2, 
    interpolate: true, 
  });
  
  left_label = new visual.TextStim({
    win: psychoJS.window,
    name: 'left_label',
    text: 'أصفر',
    font: 'Arial',
    units: undefined, 
    pos: [(- 0.5), 0.4], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'Arabic',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  target_word = new visual.TextStim({
    win: psychoJS.window,
    name: 'target_word',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'Arabic',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  tracking_mouse = new core.Mouse({
    win: psychoJS.window,
  });
  tracking_mouse.mouseClock = new util.Clock();
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var trials;
function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'stimuli.xlsx',
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial of trials) {
      snapshot = trials.getSnapshot();
      trialsLoopScheduler.add(importConditions(snapshot));
      trialsLoopScheduler.add(start_screenRoutineBegin(snapshot));
      trialsLoopScheduler.add(start_screenRoutineEachFrame());
      trialsLoopScheduler.add(start_screenRoutineEnd(snapshot));
      trialsLoopScheduler.add(trialRoutineBegin(snapshot));
      trialsLoopScheduler.add(trialRoutineEachFrame());
      trialsLoopScheduler.add(trialRoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var start_screenMaxDurationReached;
var gotValidClick;
var start_screenMaxDuration;
var start_screenComponents;
function start_screenRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'start_screen' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    start_screenClock.reset();
    routineTimer.reset();
    start_screenMaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the start_mouse
    // current position of the mouse:
    start_mouse.x = [];
    start_mouse.y = [];
    start_mouse.leftButton = [];
    start_mouse.midButton = [];
    start_mouse.rightButton = [];
    start_mouse.time = [];
    start_mouse.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('start_screen.started', globalClock.getTime());
    start_screenMaxDuration = null
    // keep track of which components have finished
    start_screenComponents = [];
    start_screenComponents.push(start_button);
    start_screenComponents.push(start_text);
    start_screenComponents.push(start_mouse);
    
    for (const thisComponent of start_screenComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var prevButtonState;
var _mouseButtons;
var _mouseXYs;
function start_screenRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'start_screen' ---
    // get current time
    t = start_screenClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *start_button* updates
    if (t >= 0.0 && start_button.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_button.tStart = t;  // (not accounting for frame time here)
      start_button.frameNStart = frameN;  // exact frame index
      
      start_button.setAutoDraw(true);
    }
    
    
    // if start_button is active this frame...
    if (start_button.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *start_text* updates
    if (t >= 0.0 && start_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_text.tStart = t;  // (not accounting for frame time here)
      start_text.frameNStart = frameN;  // exact frame index
      
      start_text.setAutoDraw(true);
    }
    
    
    // if start_text is active this frame...
    if (start_text.status === PsychoJS.Status.STARTED) {
    }
    
    // *start_mouse* updates
    if (t >= 0.0 && start_mouse.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_mouse.tStart = t;  // (not accounting for frame time here)
      start_mouse.frameNStart = frameN;  // exact frame index
      
      start_mouse.status = PsychoJS.Status.STARTED;
      start_mouse.mouseClock.reset();
      prevButtonState = start_mouse.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if start_mouse is active this frame...
    if (start_mouse.status === PsychoJS.Status.STARTED) {
      _mouseButtons = start_mouse.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          start_mouse.clickableObjects = eval(start_button)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(start_mouse.clickableObjects)) {
              start_mouse.clickableObjects = [start_mouse.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of start_mouse.clickableObjects) {
              if (obj.contains(start_mouse)) {
                  gotValidClick = true;
                  start_mouse.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              start_mouse.clicked_name.push(null);
          }
          _mouseXYs = start_mouse.getPos();
          start_mouse.x.push(_mouseXYs[0]);
          start_mouse.y.push(_mouseXYs[1]);
          start_mouse.leftButton.push(_mouseButtons[0]);
          start_mouse.midButton.push(_mouseButtons[1]);
          start_mouse.rightButton.push(_mouseButtons[2]);
          start_mouse.time.push(start_mouse.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of start_screenComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function start_screenRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'start_screen' ---
    for (const thisComponent of start_screenComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('start_screen.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('start_mouse.x', start_mouse.x);
    psychoJS.experiment.addData('start_mouse.y', start_mouse.y);
    psychoJS.experiment.addData('start_mouse.leftButton', start_mouse.leftButton);
    psychoJS.experiment.addData('start_mouse.midButton', start_mouse.midButton);
    psychoJS.experiment.addData('start_mouse.rightButton', start_mouse.rightButton);
    psychoJS.experiment.addData('start_mouse.time', start_mouse.time);
    psychoJS.experiment.addData('start_mouse.clicked_name', start_mouse.clicked_name);
    
    // the Routine "start_screen" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialMaxDurationReached;
var trialMaxDuration;
var trialComponents;
function trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialClock.reset();
    routineTimer.reset();
    trialMaxDurationReached = false;
    // update component parameters for each repeat
    target_word.setColor(new util.Color(text_color));
    target_word.setText(word);
    // setup some python lists for storing info about the tracking_mouse
    // current position of the mouse:
    tracking_mouse.x = [];
    tracking_mouse.y = [];
    tracking_mouse.leftButton = [];
    tracking_mouse.midButton = [];
    tracking_mouse.rightButton = [];
    tracking_mouse.time = [];
    tracking_mouse.corr = [];
    tracking_mouse.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('trial.started', globalClock.getTime());
    trialMaxDuration = null
    // keep track of which components have finished
    trialComponents = [];
    trialComponents.push(right_box);
    trialComponents.push(right_label);
    trialComponents.push(left_box);
    trialComponents.push(left_label);
    trialComponents.push(target_word);
    trialComponents.push(tracking_mouse);
    
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var corr;
var corrAns;
function trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trial' ---
    // get current time
    t = trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *right_box* updates
    if (t >= 0.0 && right_box.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      right_box.tStart = t;  // (not accounting for frame time here)
      right_box.frameNStart = frameN;  // exact frame index
      
      right_box.setAutoDraw(true);
    }
    
    
    // if right_box is active this frame...
    if (right_box.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *right_label* updates
    if (t >= 0.0 && right_label.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      right_label.tStart = t;  // (not accounting for frame time here)
      right_label.frameNStart = frameN;  // exact frame index
      
      right_label.setAutoDraw(true);
    }
    
    
    // if right_label is active this frame...
    if (right_label.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *left_box* updates
    if (t >= 0.0 && left_box.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      left_box.tStart = t;  // (not accounting for frame time here)
      left_box.frameNStart = frameN;  // exact frame index
      
      left_box.setAutoDraw(true);
    }
    
    
    // if left_box is active this frame...
    if (left_box.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *left_label* updates
    if (t >= 0.0 && left_label.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      left_label.tStart = t;  // (not accounting for frame time here)
      left_label.frameNStart = frameN;  // exact frame index
      
      left_label.setAutoDraw(true);
    }
    
    
    // if left_label is active this frame...
    if (left_label.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *target_word* updates
    if (t >= 0.0 && target_word.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      target_word.tStart = t;  // (not accounting for frame time here)
      target_word.frameNStart = frameN;  // exact frame index
      
      target_word.setAutoDraw(true);
    }
    
    
    // if target_word is active this frame...
    if (target_word.status === PsychoJS.Status.STARTED) {
    }
    
    // *tracking_mouse* updates
    if (t >= 0.0 && tracking_mouse.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      tracking_mouse.tStart = t;  // (not accounting for frame time here)
      tracking_mouse.frameNStart = frameN;  // exact frame index
      
      tracking_mouse.status = PsychoJS.Status.STARTED;
      tracking_mouse.mouseClock.reset();
      prevButtonState = tracking_mouse.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if tracking_mouse is active this frame...
    if (tracking_mouse.status === PsychoJS.Status.STARTED) {
      _mouseButtons = tracking_mouse.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          tracking_mouse.clickableObjects = eval([right_box, left_box])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(tracking_mouse.clickableObjects)) {
              tracking_mouse.clickableObjects = [tracking_mouse.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of tracking_mouse.clickableObjects) {
              if (obj.contains(tracking_mouse)) {
                  gotValidClick = true;
                  tracking_mouse.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              tracking_mouse.clicked_name.push(null);
          }
          // check whether click was in correct object
          if (gotValidClick) {
              corr = 0;
              corrAns = eval( correct_ans);
              for (let obj of [corrAns]) {
                  if (obj.contains(tracking_mouse)) {
                      corr = 1;
                  };
              };
              tracking_mouse.corr.push(corr);
          };
          _mouseXYs = tracking_mouse.getPos();
          tracking_mouse.x.push(_mouseXYs[0]);
          tracking_mouse.y.push(_mouseXYs[1]);
          tracking_mouse.leftButton.push(_mouseButtons[0]);
          tracking_mouse.midButton.push(_mouseButtons[1]);
          tracking_mouse.rightButton.push(_mouseButtons[2]);
          tracking_mouse.time.push(tracking_mouse.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trial' ---
    for (const thisComponent of trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('trial.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('tracking_mouse.x', tracking_mouse.x);
    psychoJS.experiment.addData('tracking_mouse.y', tracking_mouse.y);
    psychoJS.experiment.addData('tracking_mouse.leftButton', tracking_mouse.leftButton);
    psychoJS.experiment.addData('tracking_mouse.midButton', tracking_mouse.midButton);
    psychoJS.experiment.addData('tracking_mouse.rightButton', tracking_mouse.rightButton);
    psychoJS.experiment.addData('tracking_mouse.time', tracking_mouse.time);
    psychoJS.experiment.addData('tracking_mouse.corr', tracking_mouse.corr);
    psychoJS.experiment.addData('tracking_mouse.clicked_name', tracking_mouse.clicked_name);
    
    // the Routine "trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
