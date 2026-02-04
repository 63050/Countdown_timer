const endDate=new Date("20 Dec,2026 12:00:00").getTime();
const startDate=new Date().getTime();

let x=setInterval(function updateTimer(){
    const now= new Date().getTime();
    const DistanceCovered=now-startDate;
    const DistancePending=endDate-now;

    const days=Math.floor(DistancePending/(24*60*60*1000));
    const hours=Math.floor(DistancePending%(24*60*60*1000)/(60*60*1000));
    const minutes=Math.floor(DistancePending%(60*60*1000)/(60*1000));
    const seconds=Math.floor(DistancePending%(60*1000)/(1000))

    document.getElementById("days").innerHTML=days
    document.getElementById("hours").innerHTML=hours
    document.getElementById("minutes").innerHTML=minutes
    document.getElementById("seconds").innerHTML=seconds

    //to calculate the width of the progress in progress bar
    const totalDistance=endDate-startDate;
    const percentageDistance=(DistanceCovered/totalDistance)*100;

    document.getElementById("progress-bar").style.width=percentageDistance+"%";

    if(DistancePending<0){
        clearInterval(x);
        document.getElementById("countdown").innerHTML="EXPIRED";
        document.getElementById("progress-bar").style.width="100%";
    }




}
,1000);


