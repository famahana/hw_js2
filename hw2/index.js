//#1
// const car = {
//     manafucture:"Toyota",
//     model:"Camry",
//     yearOfCreate:"2007",
//     middleSpeed:"100"
// }
// function showCar(car)
// {
//     console.log(`Manafucture : ${car.manafucture}`)
//     console.log(`Model : ${car.model}`)
//     console.log(`Year of create : ${car.yearOfCreate}`)
//     console.log(`middleSpeed : ${car.middleSpeed}`)
// }
// function calculateSpeed(distance,car)
// {
//     let speed = Number(car.middleSpeed)
//     let travelHours = distance / speed
//     let breaks = Math.floor(travelHours / 4)
//     let totaltime = travelHours + breaks
//     console.log(`Time to travel - ${totaltime}`)
// }
// showCar(car)
// calculateSpeed(150,car)
//#2
const time = 
{
    hours:22,
    minutes:50,
    seconds:25
}
function showTime(time)
{
    console.log(`${time.hours}:${time.minutes}:${time.seconds}`)

}
function addSeconds(time,seconds)
{
    time.seconds +=seconds
    if(time.seconds >= 60)
    {
        time.minutes += Math.floor(time.seconds / 60)
        time.seconds = time.seconds % 60
    }
    if(time.minutes >= 60)
    {
        time.hours += Math.floor(time.minutes / 60)
        time.minutes = time.minutes % 60
    }
    if(time.hours >= 24)
    {
        time.hours = time.hours % 24
    }
}
function addMinutes(time,minutes)
{
    time.minutes += minutes
    if(time.minutes >= 60)
    {
        time.hours += Math.floor(time.minutes / 60)
        time.minutes = time.minutes % 60
    }
    if(time.hours >= 24)
    {
        time.hours = time.hours % 24
    }
}
function addHours(t,hours)
{
    t.hours += hours
    if(t.hours >=24)
    {
        t.hours = t.hours % 24
    }
}

showTime(time)
addSeconds(time,25)
showTime(time)
addMinutes(time,30)
showTime(time)
addHours(time,6)
showTime(time)