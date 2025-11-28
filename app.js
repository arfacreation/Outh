let api ="https://vtdjxmoanbtqafbzkult.supabase.co"
let key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0ZGp4bW9hbmJ0cWFmYnprdWx0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwMzc4MTUsImV4cCI6MjA3ODYxMzgxNX0.mmOzgzPre4SxZU286J-Gn45dvBYX9sMBCPcz-EXRqhw"
let client = supabase.createClient(api,key)

let button2 = document.getElementById("button2")
let button = document.getElementById("button")


button.addEventListener("click" , async ()=>{
    const { data, error } = await client.auth.signInWithOAuth({
  provider: 'google',
    options: {
            redirectTo: window.location.origin + '/google.html'
        }
})
if (error) {
    console.log("error===>" + error.message);
} 

})




button2.addEventListener("click" , async ()=>{
      const { data, error } = await client.auth.signInWithOAuth({
  provider: 'github' ,
     options: {
            redirectTo: window.location.origin + '/github.html'
        }
})
if (error) {
    console.log("error===>" + error.message);
} 

})