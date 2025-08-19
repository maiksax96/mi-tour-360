var APP_DATA = {
  "scenes": [
    {
      "id": "0-frontis-cim",
      "name": "FRONTIS CIM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "yaw": -0.20840276438220684,
        "pitch": -0.002405307240241683,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -0.12903560029105066,
          "pitch": 0.039355478042244485,
          "rotation": 0,
          "target": "1-hall-cim"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-hall-cim",
      "name": "HALL CIM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.0501696439838977,
          "pitch": -0.15600722648812138,
          "rotation": 0,
          "target": "0-frontis-cim"
        },
        {
          "yaw": 2.560688997751603,
          "pitch": -0.12413472014504734,
          "rotation": 5.497787143782138,
          "target": "3-pasillo-bao"
        },
        {
          "yaw": -1.5186999983808143,
          "pitch": -0.1248656690256098,
          "rotation": 0,
          "target": "2-cim"
        },
        {
          "yaw": -0.47370311004620724,
          "pitch": -0.039478770824732834,
          "rotation": 0,
          "target": "4-oficina-luis-vera"
        },
        {
          "yaw": 1.780456823450069,
          "pitch": -0.13700758397453505,
          "rotation": 5.497787143782138,
          "target": "5-mitad-escala-2piso"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cim",
      "name": "CIM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.8173658757806521,
          "pitch": 0.12085970850442251,
          "rotation": 0,
          "target": "1-hall-cim"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-pasillo-bao",
      "name": "PASILLO BAÑO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.8189563525591552,
          "pitch": -0.0018902081167873064,
          "rotation": 0,
          "target": "3-pasillo-bao"
        },
        {
          "yaw": -1.3076102683036694,
          "pitch": -0.08765786706820222,
          "rotation": 0,
          "target": "6-fablab-a"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-oficina-luis-vera",
      "name": "OFICINA LUIS VERA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.0004972574928015,
          "pitch": -0.0246192821123703,
          "rotation": 4.71238898038469,
          "target": "1-hall-cim"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-mitad-escala-2piso",
      "name": "MITAD ESCALA 2PISO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.797389708630515,
          "pitch": -0.39634157972204775,
          "rotation": 0.7853981633974483,
          "target": "8-centro-2do-piso"
        },
        {
          "yaw": -1.413344476920816,
          "pitch": 0.27813820011146007,
          "rotation": 4.71238898038469,
          "target": "1-hall-cim"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-fablab-a",
      "name": "FABLAB A",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1354846548874598,
          "pitch": -0.07483388320333262,
          "rotation": 0,
          "target": "3-pasillo-bao"
        },
        {
          "yaw": 2.4454523411255833,
          "pitch": 0.017121551214948738,
          "rotation": 0,
          "target": "7-laboratorio-b-fablab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-laboratorio-b-fablab",
      "name": "LABORATORIO B FABLAB",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.79328142453363,
          "pitch": 0.09437196374108936,
          "rotation": 0,
          "target": "6-fablab-a"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-centro-2do-piso",
      "name": "CENTRO 2DO PISO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.36129733695328525,
          "pitch": 0.10680891484994959,
          "rotation": 3.9269908169872414,
          "target": "5-mitad-escala-2piso"
        },
        {
          "yaw": 0.16369431307380822,
          "pitch": 0.07360956006292341,
          "rotation": 5.497787143782138,
          "target": "15-pasillo-2do-piso-2"
        },
        {
          "yaw": -2.885610894994862,
          "pitch": -0.277609463150732,
          "rotation": 0.7853981633974483,
          "target": "9-oficina-jorge"
        },
        {
          "yaw": 2.6440515213641413,
          "pitch": -0.09820748389673639,
          "rotation": 0,
          "target": "10-macro"
        },
        {
          "yaw": 2.3703661510239797,
          "pitch": -0.04175122400411446,
          "rotation": 5.497787143782138,
          "target": "12-puerta-proyectos-y-doctorado"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-oficina-jorge",
      "name": "OFICINA JORGE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5987205502814987,
          "pitch": 0.10044552474182389,
          "rotation": 4.71238898038469,
          "target": "8-centro-2do-piso"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-macro",
      "name": "MACRO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.1492124517345133,
          "pitch": -0.08205937714757461,
          "rotation": 0,
          "target": "8-centro-2do-piso"
        },
        {
          "yaw": -1.4478632304960293,
          "pitch": -0.09341189960660401,
          "rotation": 5.497787143782138,
          "target": "11-sala-reunion-macro"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-sala-reunion-macro",
      "name": "SALA REUNION MACRO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.5197528513532603,
          "pitch": -0.003925688236890323,
          "rotation": 5.497787143782138,
          "target": "10-macro"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-puerta-proyectos-y-doctorado",
      "name": "PUERTA PROYECTOS Y DOCTORADO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.4414527979243807,
          "pitch": -0.17443711481609014,
          "rotation": 0,
          "target": "13-doctorado"
        },
        {
          "yaw": 0.22871252999126135,
          "pitch": -0.29066055814080727,
          "rotation": 0,
          "target": "10-macro"
        },
        {
          "yaw": -2.8270895470209414,
          "pitch": -0.13688875996362349,
          "rotation": 0,
          "target": "8-centro-2do-piso"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-doctorado",
      "name": "DOCTORADO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6863345005131505,
          "pitch": 0.08574983219277144,
          "rotation": 5.497787143782138,
          "target": "12-puerta-proyectos-y-doctorado"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-curricular",
      "name": "CURRICULAR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.548547380010831,
          "pitch": -0.26414565690096126,
          "rotation": 0.7853981633974483,
          "target": "15-pasillo-2do-piso-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-pasillo-2do-piso-2",
      "name": "PASILLO 2DO PISO 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7432587770658436,
          "pitch": -0.017271836054138845,
          "rotation": 0,
          "target": "8-centro-2do-piso"
        },
        {
          "yaw": -0.213565355925164,
          "pitch": -0.14799380696475417,
          "rotation": 0,
          "target": "14-curricular"
        },
        {
          "yaw": -1.369701062168362,
          "pitch": -0.04143750936412971,
          "rotation": 0,
          "target": "16-comunicaciones"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-comunicaciones",
      "name": "COMUNICACIONES",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3115090344773552,
          "pitch": 0.15517512660668586,
          "rotation": 0.7853981633974483,
          "target": "15-pasillo-2do-piso-2"
        },
        {
          "yaw": 0.6771031649845654,
          "pitch": 0.25959886333483695,
          "rotation": 5.497787143782138,
          "target": "17-oficina-sheila"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-oficina-sheila",
      "name": "OFICINA SHEILA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "yaw": 0.894361999800859,
        "pitch": 0.05666737456433424,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.665322465634917,
          "pitch": 0.2639406223515621,
          "rotation": 0.7853981633974483,
          "target": "16-comunicaciones"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "CIM",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
