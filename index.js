var totalSeconds=25*60;
var secondsLeft=totalSeconds;
var timerId=null;
var isRunning=false;
var clockDisplay=document.getElementById("clockDisplay");
var startBtn=document.getElementById("startBtn");
var statusText=document.getElementById("statusText");
function formatTime(seconds)
{
    var mins=Math.floor(seconds/60);
    var secs=seconds%60;
    if(secs<10)
    {
        sec="0"+secs;
    }
    if(mins<10)
    {
        mins="0"+mins;
    }
    return mins+":"+secs;
}
function updateDisplay()
{
    clockDisplay.textContent=formatTime(secondsLeft);
}
function tick()
{
    if(secondsLeft>0)
    {
        secondsLeft=secondsLeft-1;
        updateDisplay();
    }
    else
    {
        clearInterval(timerId);
        isRunning=false;
        startBtn.textContent="Start";
        statusText.textContent="Time's up! Great work.";
    }
}
function startTimer()
{
    isRunning=true;
    startBtn.textContent="Pause";
    statusText.textContent="Studying...";
    timerId=setInterval(tick,1000);
}
function pauseTimer()
{
    isRunning=false;
    startBtn.textContent="Start";
    statusText.textContent="Paused";
    clearInterval(timerId);
}
function toggleTimer()
{
    if(isRunning)
    {
        pauseTimer();
    }
    else{
        if(secondsLeft>0)
        {
            startTimer();
        }
    }
}
function resetTimer()
{
    clearInterval(timerId);
    isRunning=false;
    secondsLeft=totalSeconds;
    startBtn.textContent="Start";
    statusText.textContent="";
    updateDisplay();
}
function setMinutes(mins)
{
    clearInterval(timerId)
    isRunning=false;
    totalSeconds=mins*60;
    secondsLeft=totalSeconds;
    startBtn.textContent="Start";
    statusText.textContent="";
    updateDisplay();
}
updateDisplay();