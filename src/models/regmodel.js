let conn=require("../config/db.js");

exports.saveUser=(...regData)=>{
    conn.query("insert into nureg values('0',?,?,?,?,?)",
        [...regData],(err,result)=>{
          
            
            
            if(err)
            {
                console.log(err);
                
                return false;
            }
            else{
                console.log(result);
                
                return true;
            }
        }
    )
}
exports.validateUserFromDb=(...userCred)=>{
    let proise=new Promise((resolve,reject)=>{
        conn.query("select *from nureg where username=? and password=?",
            [...userCred],(err,result)=>{
                if(err){
                    reject(err);
                }
                else{
                    console.log(result);
                    resolve(result);
                }
            })
    });
    return Promise;
   
    
};
