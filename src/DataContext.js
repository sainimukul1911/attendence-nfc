import React, { useState ,createContext} from 'react'


export const DataContext=createContext();




export const DataProvider = (props)=>{
    const [data,setData]=useState( [
        {
            teacherId:'39A77060',
            teacherData:[{
                class:'22CSE21',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            },
            {
                class:'22CSE6',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            },
            {
                class:'22CSE22',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            },
            {
                class:'22CSE23',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            }
    
        ]
         },{
            teacherId:'E11111',
            teacherData:[{
                class:'22CSE21',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            },
            {
                class:'22CSE6',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            },
            {
                class:'22CSE22',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            },
            {
                class:'22CSE23',
                attendance:[
                    {
                        date:'2025-08-09',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    },
                    {
                        date:'2025-10-01',
                        uids:['22BCS7025','22BCS5946','22BCS7042','22BCS7001','22BCS7002','22BCS7003','22BCS7004','22BCS7005','22BCS7006','22BCS7007',]
                    }
                ]
            }
    
        ]
         }
        
    ])
    return(
        <DataContext.Provider value={[data,setData]}>
            {props.children}
        </DataContext.Provider>

    );
}