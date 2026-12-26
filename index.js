#!/usr/bin/env node
// const URL = `https://api.github.com/users/${}/events`;
// const userName = args[2];

function showHelp(){
    console.log(
        `github-activity <username>`
    )
}

function formatPushEvent(activity){
    return `Pushed code to ${activity.repo.name} (${activity.payload.ref.split("/").pop()} branch)`;
}
function formatCreateEvent(activity){
    const repoName = activity.repo.name;
    const ref_type = activity.payload.ref_type;
    const ref = activity.payload.ref;

    return `Created a ${ref_type} named ${ref} in ${repoName}`
}
function formatWatchEvent(activity){
    const repoName = activity.repo.name;
    return `Starred ${repoName}`
}
function formatActivity(activities) {
    const recentActivities = []
    for(let i=0;i<activities.length;i++){
        const activity = activities[i];
        const activityType = activity.type;
        switch(activityType){
            case "PushEvent":
                recentActivities.push(formatPushEvent(activity));
                break;

            case "CreateEvent":
                recentActivities.push(formatCreateEvent(activity));
                break;

            case "WatchEvent":
                recentActivities.push(formatWatchEvent(activity));
                break;

            default:
                recentActivities.push(`Performed ${activity.type} on ${activity.repo.name}`);
            }
    }
    return recentActivities;
}

async function fetchUserRecentActivity(userName){
    const url = `https://api.github.com/users/${userName}/events`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Invalid UserName`);
    }
    const result = await response.json();
    return result;
};

async function main() {
    try{
        const args = process.argv;
        if(args.length < 3){
            showHelp();
            return;
        }
        else{
            const userName = args[2];
            const activities = await fetchUserRecentActivity(userName);
            if(activities.length === 0){
                console.log("No recent activity found for this user.");
                return;
            }
            
            const recentActivities = formatActivity(activities);
            recentActivities.forEach(activity => {
                console.log(activity);
            });
        }
    }
    catch(e){
        console.error(e.message);
    }
}

main();
