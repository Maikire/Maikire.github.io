/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/2023/01/01/Shoka/邮箱与头像绑定/index.html","bd5eb7908cfb530068684832a07d5804"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/WallManger.png","eb9142fecb8bfb0fdb5adcabcad0ebc8"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/components.png","bcb5787d295c56fb04dbef440d7a4256"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/index.html","5a36bab936bc0f7738bffff971d02ad1"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/interface.gif","b39c66c21577b2fe05c6bfa5b2379deb"],["/2023/03/20/CSharp/CSharpBasics/CSharp基础笔记/index.html","4b347dfa95e9e9bbf76c9ed3d86c5bde"],["/2023/03/20/DesignPatterns/设计模式/index.html","e206b39634f868671e5c30e90c71a1b6"],["/2023/03/21/CSharp/CSharpToolClass/JSON解析/index.html","7e23c3c1b87ee7c8b84a8da5002811d0"],["/2023/03/24/DesignPatterns/单例模式/index.html","a7d7e699b3c24eefa9b81f865e9af1df"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/AllUI.png","aa4c07c3cc9264982f7d9bea117000d4"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/Demo.gif","83d5e1fce7b9b15567bf5f0a8f01eeae"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartButton.png","d0a257058e2f8baf98be0f8dd29d039d"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartCanvas.png","2fd0b3b88e859bf9f0a349fc3dd83a15"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/UI.png","6ececa7e63a89c602f10e6627e9b595c"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/diagram.png","fef096c7776b43b064a80f6a4c31b8ab"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/index.html","46e80a4d45a3a7813fa13dd01d71180f"],["/2023/03/24/Unity/UnityToolClass/变换组件助手类/index.html","f545217d34901821ea8682473d58ebfb"],["/2023/03/27/CSharp/CSharpToolClass/数组助手类/index.html","fa3be99798b6d78e084c53ae0fd34622"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo1.png","93573a14611e1c1ae5787012d2fda235"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo2.png","2c4e5fb274c00e177ea3dc18da0c40ea"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/index.html","4d4d4f6d27bf4135f992cc745a641066"],["/2023/03/28/CSharp/CSharpBasics/事件（Event）/index.html","fdd1cf010a8e64a1859411083e5340d3"],["/2023/03/28/CSharp/CSharpBasics/反射（Reflection）/index.html","6b8e82781c0c54deaf744fe05039122d"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/index.html","cea017609635a8121ba4f97d207ad206"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/03/28/CSharp/CSharpBasics/枚举器（Enumerator）/index.html","7904d1b24afb958f20f96f481b5f9ee8"],["/2023/03/28/Unity/UnityBasics/协同程序（Coroutine）/index.html","672178d39b6f12f6869f22d48410931f"],["/2023/04/13/Unity/UnityToolClass/对象池/index.html","3158d5c3d6b9b4d9f4a4b7b27da8823c"],["/2023/04/13/Unity/UnityToolClass/生成资源配置文件/index.html","00ceaaf62d1abdc3795b601bfba42ec8"],["/2023/04/13/Unity/UnityToolClass/资源管理器/index.html","46de6152565ff7fa1c9511bb3cf3d6b3"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/01.png","dcb68864d5c5f86c347207ffa7d2269c"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Animator.png","1100f576caebb2f8867c91655a81320e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/ClassDiagram.png","9001338875a1c5a32626fa7426bd5434"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_1.png","c104bb9d288af719a9fc67c4180d0096"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_2.png","ca33122ce93dcce1db7dd52ee39f6e1d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_3.png","b4ac04568ccc3e4254c9e6dfaacdeb76"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_4.png","97572bee2cd5bf33a26a0a9b93b9f4e0"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_0.png","3ac5f9c887f567e29dc0b4cd9ef66071"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_1.png","87a841e834594f2e817c7408bbfb5700"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Deployer.png","11d79f0ca1808d4f423bc355b16d2825"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Plan.png","043644706819306edfe01e4a04f2f07e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/SkillPrefab.png","81bcd7c6845daa6778daf05c1c3104a5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI.png","d7be31c5c9016542a41e7fd765cfcef5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI_1.png","72f96ebe3fee2aa83cc407606ee5535d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/index.html","5481275126b261a4dbc970a4f8e2ee3f"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/result.gif","0446b2c71265f224b49d966c7e89b358"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/Character.png","b4967729b201a2cc1a4ad6e1dc6fcf6b"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/index.html","a448f950fc82af625d8b799316397e7d"],["/2023/05/26/Unity/UnityFramework/有限状态机/1.png","defd30935c868e84b0d657e2e3c244a8"],["/2023/05/26/Unity/UnityFramework/有限状态机/2.png","0c893d7af49183e0bcad0d92b4f9fbc5"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_0.png","c5b08b6accf3ea54b5bd3e035799931e"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_1.png","90bebf97e7408fcdb22e430c98889476"],["/2023/05/26/Unity/UnityFramework/有限状态机/config.png","d79f23afa181343dab276893e53ddefb"],["/2023/05/26/Unity/UnityFramework/有限状态机/demo.gif","7670a5e0c113934c685efd1f293ba025"],["/2023/05/26/Unity/UnityFramework/有限状态机/diagram.png","5a46ec7c3f9681c42abac478011719f0"],["/2023/05/26/Unity/UnityFramework/有限状态机/index.html","43e6f039c151f3a08784512d9e2e264f"],["/2023/05/26/Unity/UnityToolClass/配置文件读取器/index.html","6cb49445954c177e991da7c7193244ec"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/Diagram.png","87a9ca4fecaabba9d9004711f533616d"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/index.html","7c29146b4cfa3ef0c4a3b146314c8d93"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Architecture.png","cbe6e3cba8adcf17d9f6771579dfcfde"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram.png","a089b8c3ea9e4ea6686dd1375bb4a086"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram_1.png","9948a4a8fb62bd76f2f2a143db383aa9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client.png","dee54b0d83ba2df4ea9ba27659e0d0a9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientLogIn.png","c684cd63f5152b62e8a2dcc7a1c8c10c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientSever.png","939c37b4c2f1a95ec9148ac2b746b5dd"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client_1.png","9539982c908f362e5fcb1706e739869f"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/GameManger.png","1d4fb949211eeb6ca3c2bbdfe38ede39"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/LogIn.png","5369c55cd53e4e70b2d8121fb2f73ad3"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Protocol.png","593686d32ec9439d2b882e313d10dd9c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever.png","26ec6d9b8d41e44de70428b5ed143333"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/SeverLogIn.png","9c7f82fedb9240e482ac639f12365655"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever_1.png","9634c0d4a2b3b46762c23ad2e23603f4"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test.png","b54d55862a890c2de37798a801f5d37c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test_1.png","407edc6a7b775a3d83d7438a9f92e78d"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/index.html","588d2e69c0778119999dd63137360128"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/demo.gif","30c288e0d25ec3cbe9f7f9ffdd3fd670"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/index.html","eadea9f27473f4bb92d7c9cf8ded3031"],["/2023/06/24/CSharp/CSharpBasics/异常处理（Exception）/index.html","a5dc6d81031900a134e1d8c140ae1145"],["/2023/06/24/CSharp/CSharpBasics/特性（Attribute）/index.html","3dcf9a4eb53088380de6ae7e20985de7"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/Exception.png","696d2a42d10a0ae877b62f573d2345b8"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/index.html","bf43e3dbbc12a6722805f01f8e825b9c"],["/2023/07/17/DesignPatterns/工厂方法模式/ClassDiagram.png","a090594ba44daa612bd6c8bf5dd51db6"],["/2023/07/17/DesignPatterns/工厂方法模式/index.html","993417a5907e7c6a8c89cf26942f1e7d"],["/2023/07/17/DesignPatterns/工厂模式/ClassDiagram.png","b5dc500c4eb62500b2bcfeb14c8c2f57"],["/2023/07/17/DesignPatterns/工厂模式/index.html","ee7b17fd6db5402230bbde784b27f561"],["/2023/07/18/DesignPatterns/代理模式/ClassDiagram.png","d3f98f5eb0ecd11512fda4090be25996"],["/2023/07/18/DesignPatterns/代理模式/index.html","96450a40958e81b01e479c1e6b04713b"],["/2023/07/18/DesignPatterns/策略模式/ClassDiagram.png","4520a8224b6ed899da0d91d166e7fcaa"],["/2023/07/18/DesignPatterns/策略模式/index.html","7fdefb84e1bd0649deed9b5bdd199eb3"],["/2023/07/18/DesignPatterns/装饰器模式/ClassDiagram.png","332a2abdb9291e995ddb07f76452ca6b"],["/2023/07/18/DesignPatterns/装饰器模式/index.html","36a1dedf4fd0457e3a961ad08a3df69c"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram1.png","b8fca12734643c7f8e8fdcab4db4d8f6"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram2.png","39a272fdc7e5573a92ca117363595c54"],["/2023/07/20/DesignPatterns/原型模式/index.html","cea1045d9fb14cf99dce10bee96cdc59"],["/2023/07/21/DesignPatterns/外观模式/ClassDiagram.png","bf136bff03e838bfc850181065ea353c"],["/2023/07/21/DesignPatterns/外观模式/index.html","2332e8099c0f2e2891534fde780b775f"],["/2023/07/21/DesignPatterns/模板模式/ClassDiagram.png","46a081aff8abad116703c59cf11706e4"],["/2023/07/21/DesignPatterns/模板模式/index.html","5cbdabe87290273a55a0ceb2e393ffc8"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/2DSprite.png","983c8799f94b2d74787ba79b0971ecd4"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/CreateSpriteAtlas.png","e63c4671801c2c659b9df0859308363a"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Sprite.png","c504d7ae2417325869d4fb2d91521d2b"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlas.png","eb20a9740afc011afdac7435a3c5c896"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlasSet.png","3e490319c67ef4c9ba5755a9a94393d6"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Texture.png","aaac39cab16a7e81211cb7caf93a2d83"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/TurnOnBatching.png","2bffa5df1d16ed036485a9766e325e41"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/index.html","0bdc3f9a67fa4e87d05e4742bdfcf785"],["/2023/07/21/Unity/UnityBasics/meta文件/index.html","72c4fa3cc5fb5950ee8ea681128176c6"],["/2023/07/22/DesignPatterns/建造者模式/ClassDiagram.png","cf795abc7b85de28bb02b5e40473f0b3"],["/2023/07/22/DesignPatterns/建造者模式/index.html","827a1ff645eb7790f1d8b8bdb288a468"],["/2023/07/23/DesignPatterns/观察者模式/ClassDiagram.png","2ab4da1f175a097ef7b31d26109640ed"],["/2023/07/23/DesignPatterns/观察者模式/index.html","5c8a96676776cb0263b6890d104ffc27"],["/2023/07/24/DesignPatterns/抽象工厂模式/ClassDiagram.png","92290d232481bb6ebd6b88006ebd7e6c"],["/2023/07/24/DesignPatterns/抽象工厂模式/index.html","07e0f9212b0367bb71371099c5bc6fed"],["/2023/07/25/DesignPatterns/状态模式/ClassDiagram.png","e6803ec7aabf9450412b386c86ff0e9e"],["/2023/07/25/DesignPatterns/状态模式/index.html","7424a929bdee1f18da93a01c0441fb36"],["/2023/07/26/DesignPatterns/适配器模式/ClassDiagram.png","583ba719433b7021543b7269c753367e"],["/2023/07/26/DesignPatterns/适配器模式/index.html","c05d799a6f68f6d7e27be231e039e0a0"],["/2023/07/27/DesignPatterns/备忘录模式/ClassDiagram.png","50592ac818e2b706cbde8bda79a410ea"],["/2023/07/27/DesignPatterns/备忘录模式/index.html","478abda10fb6c736cbd1947bcbb18cf4"],["/2023/07/28/DesignPatterns/组合模式/ClassDiagram.png","19a5675a5e725660986cb3249fbeb6e8"],["/2023/07/28/DesignPatterns/组合模式/index.html","b176b58ba6a59d0a23b2641679b2b69c"],["/2023/07/29/DesignPatterns/命令模式/ClassDiagram.png","61159b6ac777523568bdb5e99da8252d"],["/2023/07/29/DesignPatterns/命令模式/index.html","609cc58b56d2ef356aa72166c8fafe92"],["/2023/07/29/DesignPatterns/桥接模式/ClassDiagram.png","0a7d9aaa500e43b7fbfbbbfad445179c"],["/2023/07/29/DesignPatterns/桥接模式/index.html","5e4c42e1b1b1fcf7cf99889ec8419e17"],["/2023/07/29/DesignPatterns/迭代器模式/ClassDiagram.png","b2eaed8170b88ba5c21650dfa1be1431"],["/2023/07/29/DesignPatterns/迭代器模式/index.html","a99209d9c6d106c25ba839f5c6026d46"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/index.html","ad1aac4d4b7114ea4fe7945acb655d1e"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/FourHandshake.png","f937274e5b0e67c60832e7301d8ef861"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/ThreeHandshake.png","2bd8942232eb941915130f16cdca9179"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/UDPAndTCP.png","e2a29280526447d52f663ad20fcd40e8"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/index.html","bd3bdd635522feea855145894e5e6e0c"],["/2023/07/30/DesignPatterns/中介者模式/ClassDiagram.png","a4d25b77f76b818d1103d4efe52ac281"],["/2023/07/30/DesignPatterns/中介者模式/index.html","4653b0903599297ee320961c8535f4ec"],["/2023/07/30/DesignPatterns/责任链模式/ClassDiagram.png","fe6cf0e02b814ce24a2ceb3b34eaee64"],["/2023/07/30/DesignPatterns/责任链模式/index.html","bdaab7a5ab7d1170409917a133875428"],["/2023/07/31/DesignPatterns/MVC模式/ClassDiagram.png","c5e977c76f76689248ab5b183e531ebd"],["/2023/07/31/DesignPatterns/MVC模式/index.html","d2dbc58707d495d6df2022c8c87de565"],["/2023/07/31/DesignPatterns/享元模式/ClassDiagram.png","4594f6a5e43424ba0e1b56fc7d67f9c9"],["/2023/07/31/DesignPatterns/享元模式/index.html","9885c987c84b2102b5fa417c5290294c"],["/2023/07/31/DesignPatterns/解释器模式/ClassDiagram.png","ecf7f588e0ffe6537396f97d8534670f"],["/2023/07/31/DesignPatterns/解释器模式/index.html","b7c21b789b10695057a6a078a345486e"],["/2023/07/31/DesignPatterns/访问者模式/ClassDiagram.png","710efb91081afd40106f07035796ba6b"],["/2023/07/31/DesignPatterns/访问者模式/index.html","2a921e53696657a42bc1e438571ee890"],["/2023/08/02/ConfigurationFile/JSON/index.html","eecd4472b53619db5b367a16934c83c8"],["/2023/08/02/ConfigurationFile/YAML/index.html","505a23080a7e6f22457f6ce2699b1fcd"],["/2023/08/07/ConfigurationFile/XML/index.html","e9c0586a667ba428a13d4a5eb911837a"],["/2023/08/14/Unity/UnityToolClass/Sqlite助手/index.html","aa701410a1a0d2c477e5551178a62c1c"],["/2023/08/14/Unity/UnityToolClass/路径助手/index.html","32ac971acb7aa5fdc26661d1a4febfbf"],["/2023/08/21/Unity/UnityToolClass/加载场景管理器/index.html","d0ff886f5fcf01fdde069245757a8a21"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_1.png","7d346a0f9e4a26bce4bf5a85c0e7686e"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_10.png","d255ab7b0bed1fa0ea70bf7115d35186"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_11.png","aca91059e2b3c1723737446409e2782c"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_12.png","7b77a0ef9df8394e5a8fe696c7a27b65"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_13.png","768e584c40f1e579c1d66904a8266cfd"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_2.png","437f5ab67fe8c88506ea3322e7d2a35b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_3.png","52fdbc9d7da952352ed35959364977af"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_4.png","231fad4b2db021fc1581501a422eaa9b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_5.png","fc3d4897f693e95ee02b219f7e033faf"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_6.png","cc2a8406db63f3b13e4d4c3d1971d018"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_7.png","35d8346f38abd4c92611292fee319a56"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_8.png","157fbfb62dea1c39ccb74c49bbd30d97"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_9.png","87442d4255bcf3f4d697ba857b96a655"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/index.html","ae6ad9d4b7de2a3a400b7b7167e148de"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_0.png","bf706d1b76f6746d342c208a6a40a621"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_1.png","1fde433ef6991c592a1d13c2048a7376"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_2.png","e6d1eff651021d0356f62a0a7fc25386"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_3.png","24b8af01496eb16163a89f2818472d51"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_4.png","582b3d2371da5be24ea6298967136ceb"],["/2023/12/03/Unity/UnityBasics/群落算法/demo.gif","1902bc6ed15f85e00a5d343fa09d11af"],["/2023/12/03/Unity/UnityBasics/群落算法/index.html","146bda6fced85f681c594fdd742a71a9"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB.png","6a55c8fd10f7d27164f904fd094336b0"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB_1.png","c4a5972fff39f1e5613e6261615f7816"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/index.html","534c2b48a9dd368b37105b7761d59c21"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/Install.png","1322766984bba19010952dea15dadd98"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/NetworkManager.png","0ef18d6b9cdea2612e1e7b0f04795c14"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/UnityTransport.png","00361bc613110458c868182d9996ad06"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/demo.gif","38d242b3640e0a1df85ee5c8ea32cbd8"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/index.html","4639527764e308c419422dbdf5ddf41f"],["/2024/09/01/Shoka/Shoka主题的数学公式/index.html","e099f09cd1bd864332614dff9241a13f"],["/2024/10/01/ComputerBasics/操作系统/21153508.jpg","6ef415b94914ae3b0113208857273d19"],["/2024/10/01/ComputerBasics/操作系统/21153559.jpg","5baac56eacafb02be621d048b194d62f"],["/2024/10/01/ComputerBasics/操作系统/21153618.jpg","ef95035804e9171d8c2b4d1709450e8f"],["/2024/10/01/ComputerBasics/操作系统/21153955.jpg","1144adac7f8c94cdee6da0215ad92d4a"],["/2024/10/01/ComputerBasics/操作系统/21154820.jpg","14ead7bf8b373a817695461c2066c37a"],["/2024/10/01/ComputerBasics/操作系统/21155618.jpg","c2e8b18ebdd0e98f5ec005dea413e3d6"],["/2024/10/01/ComputerBasics/操作系统/21155951.jpg","e6e8fdd5149278370df2a5b5546e7aa1"],["/2024/10/01/ComputerBasics/操作系统/21161802.jpg","87ee19b888f158311fa2c87efc9c2fa9"],["/2024/10/01/ComputerBasics/操作系统/21162509.jpg","e14568c6332eaf0f2542bb91fd3463a9"],["/2024/10/01/ComputerBasics/操作系统/21163807.jpg","e631b3d87548dc91531813c92cc016b0"],["/2024/10/01/ComputerBasics/操作系统/21164812.jpg","627c81e59ce91a831f3d11ba9e37443a"],["/2024/10/01/ComputerBasics/操作系统/21165304.jpg","10da8cb5129a63579d9eab103feb64d5"],["/2024/10/01/ComputerBasics/操作系统/21181059.jpg","e0a6bc3a503989fe2a2c2c803057fd31"],["/2024/10/01/ComputerBasics/操作系统/21185753.jpg","3e367d8a0e6d3d89af45dc07e289c9df"],["/2024/10/01/ComputerBasics/操作系统/21193468.jpg","071b3e5267b4e188e752faae781298cf"],["/2024/10/01/ComputerBasics/操作系统/212328366.jpg","ea3a21fff5c3125ca61651326d769be2"],["/2024/10/01/ComputerBasics/操作系统/213081351.jpg","c89838967d70c204a3b7ab982660d1a3"],["/2024/10/01/ComputerBasics/操作系统/215522977.jpg","ea2ca3770518f038eefa4843286df859"],["/2024/10/01/ComputerBasics/操作系统/215522978.jpg","a8c41a1f4aae08e94f74167aa57c5f31"],["/2024/10/01/ComputerBasics/操作系统/21553429.jpg","12fd8bddf703ce81f875f31219c73f34"],["/2024/10/01/ComputerBasics/操作系统/217713731.jpg","fc6a0f344900d9a8d13c5562243bc6d7"],["/2024/10/01/ComputerBasics/操作系统/217731751.jpg","bd9e7c1429c4e5eff1416995b7b75be0"],["/2024/10/01/ComputerBasics/操作系统/217739518.jpg","fd5372514c73c821b2f62f4e72a667bf"],["/2024/10/01/ComputerBasics/操作系统/index.html","ef41a1df6be78914c4d2a8a2e9352ef6"],["/2024/10/01/ComputerBasics/数据结构/21143565.jpg","189329362ef24f3207c672649723422a"],["/2024/10/01/ComputerBasics/数据结构/21192521.jpg","cd809380c82f806186f4c91386413222"],["/2024/10/01/ComputerBasics/数据结构/21192522.jpg","f40350ab92c5d1500728995317f97112"],["/2024/10/01/ComputerBasics/数据结构/21192565.jpg","d92540ccc695436121e67baf8a79da95"],["/2024/10/01/ComputerBasics/数据结构/21292565.jpg","eeff08331ab1954886fcf72fce95829a"],["/2024/10/01/ComputerBasics/数据结构/index.html","3b9a99e9e3412ee58fcd1e43c2222f3a"],["/2025/01/10/RegularExpression/正则表达式/index.html","1a0e666a7cf8b6155a73a03181d11f26"],["/2025/01/20/Lua/Lua/Stack.png","206e1d92f046f24ffca051e54212f52f"],["/2025/01/20/Lua/Lua/index.html","56bd7450cdf3b5e7410ba85eff9247f6"],["/2025/02/12/Lua/Lua + CSharp/index.html","1e3b608361605e6e04c2075f3867341a"],["/2025/08/20/Unity/UnityFramework/行为树/ClassDiagram.png","0903ea1297092d38162ba2d8198ed03e"],["/2025/08/20/Unity/UnityFramework/行为树/component.png","31bf183eb61fbc43f122c79a1ed086e5"],["/2025/08/20/Unity/UnityFramework/行为树/demo.gif","81834f584b019bc46a0578e95f6d2c85"],["/2025/08/20/Unity/UnityFramework/行为树/index.html","4137d3b360d03bc873f973154285fed5"],["/2025/11/11/CPP/CPPBasics/CPP基础笔记/index.html","e0c20e3b2913811e16c3e590b6d259b3"],["/2026/02/20/ComputerGraphics/Physics-Based Rendering/基于物理的渲染/index.html","49895b24d12033f5d14c8781e8f46b6b"],["/2026/02/21/ComputerGraphics/Physics-Based Rendering/双向反射分布函数（BRDF）/index.html","32e17c8e010afdae28c48f4c6f402af4"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/1.jpg","a4b46edc96c3134ad66ee6cc7b30d5e4"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/2.jpg","cc9b335484c3dfef43be777c3d82aadb"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/3.jpg","617f43aa73c15ed9a9d70d5f5752b232"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/index.html","708507e1fd99347f0cad188064a25722"],["/2026/03/01/ComputerGraphics/Physics-Based Rendering/Kulla-Conty 多次散射补偿/index.html","b02e165b0c8315c2f71904b26032c5af"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/1.jpg","5b5b0274aadafbd7854f2fed2b34ecd5"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/index.html","e0f5de334c28f6c9c20e4ef9ce15f67a"],["/2026/07/06/ComputerGraphics/Games/Games101 笔记/index.html","db551ae4a76cfe3e099bb895a937287a"],["/2026/07/07/ComputerGraphics/Games/Games101 作业/index.html","d1861b0882a97075daa49f9b48db69a4"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/index.html","8198b8bc4d45fd471dca3782ab7e67d9"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/machine.png","86daac4da0b1e49f620c73b5be2b60e1"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/test.png","79ceb2fcd2e969da36f63f705e0f4e3a"],["/2026/10/15/Unity/UnityFramework/存档框架/ApplyRestore.png","b9410f8df26437c80acbf963125847d4"],["/2026/10/15/Unity/UnityFramework/存档框架/ClassDiagram.png","9aa39299e885f38f11db3f9374ef2ee3"],["/2026/10/15/Unity/UnityFramework/存档框架/ModulePartitioning.png","f8387e9c9d63032a345ac1507cc78d49"],["/2026/10/15/Unity/UnityFramework/存档框架/SavingProcess.png","efb9273ace094e717330271b4ddeffaa"],["/2026/10/15/Unity/UnityFramework/存档框架/StateTransition.png","e99d244f3bf87a00905b784a7fadafb9"],["/2026/10/15/Unity/UnityFramework/存档框架/Web.png","33dc6a47d6fbfaaf039491908326e89b"],["/2026/10/15/Unity/UnityFramework/存档框架/index.html","aaba7844447430f6d60cbfb1c86e39c3"],["/404.html","e3773b2dfb32e9415d372da237a5687f"],["/CSharp/cover.jpg","8b14a18669706db1ba7aabf6262122df"],["/ComputerGraphics/cover.jpg","c0c7944442654e509d2f38e63e5ba125"],["/DesignPatterns/cover.jpg","1267e16720b538e5858cde934272ac5c"],["/Unity/cover.jpg","a6977360a270f82fbe0d11b0f2702337"],["/about/index.html","e5aa0dd406f7b37a112e3dafe0f01d6f"],["/archives/2023/01/index.html","8381e285910200bfd742d8c0e60f0e63"],["/archives/2023/03/index.html","62a3314c22552963780943737cb5702c"],["/archives/2023/03/page/2/index.html","f545c738c44f9379c5ddc10504b12b1b"],["/archives/2023/04/index.html","2e198a3f76d8183e2161863cd2a53e8e"],["/archives/2023/05/index.html","72e5c5eabb7c162b31d55cbd21fa4f7a"],["/archives/2023/06/index.html","b97b5a58f91735fd01339a111c4c8940"],["/archives/2023/07/index.html","597304bda7a8442a68712cb3355f61a7"],["/archives/2023/07/page/2/index.html","ee4722e4ee7b3452554abea79835d261"],["/archives/2023/07/page/3/index.html","94f7f20149b3052fcf87cbb24df74ffc"],["/archives/2023/08/index.html","09d6db25e8cae6ba2eb7479629040472"],["/archives/2023/12/index.html","62682b3115c494c24dbd8adc7a6f7876"],["/archives/2023/index.html","9999c63958c0d8d44233dd9eac3685f6"],["/archives/2023/page/2/index.html","6c0bc5d0223a0f5ac028bb87009dbdc2"],["/archives/2023/page/3/index.html","16206d95c0f0826f0d80b8014bc3c3e0"],["/archives/2023/page/4/index.html","eb7fb44acd1bf48ed7ced2889398b2c3"],["/archives/2023/page/5/index.html","cb7559366ba4da1434e981eaabf44cbd"],["/archives/2023/page/6/index.html","d8c0170d042eda047079a7cd0ea8bb88"],["/archives/2023/page/7/index.html","d42bd14e9d8ef8025cffcc6e53cf1c7d"],["/archives/2024/01/index.html","32d7f47a728d006bc22340ef1778eaff"],["/archives/2024/09/index.html","570bb8228d0e1c2b6b7ffc691378f2d7"],["/archives/2024/10/index.html","9e508c76ac6e49b008d2453931e749f9"],["/archives/2024/index.html","c5f0350470e7c58342d550b8ba35f0f5"],["/archives/2025/01/index.html","e1b709b368391d3477ed421c3c5de060"],["/archives/2025/02/index.html","a63d437e95c393c08852bb1a023aca1c"],["/archives/2025/08/index.html","ced18becce5196c15d56a67009419178"],["/archives/2025/11/index.html","065d077205b738bef4785b15f12ca5fb"],["/archives/2025/index.html","ba493538e6c3fdfda9f6d0fd4c07991e"],["/archives/2026/02/index.html","4e721190ad26d80756de9370a3f9f5ba"],["/archives/2026/03/index.html","43a53c8588a312f06fc5d429a2f18c61"],["/archives/2026/07/index.html","eb88eb9fe479a79e8a3e943e3516e8c2"],["/archives/2026/08/index.html","84ffc5a077b540eb488e1c8b6366dc2e"],["/archives/2026/10/index.html","4fca4817aeb8bab23864dca8f6e7f2eb"],["/archives/2026/index.html","998e51d79ebc620edf11fc3db085c575"],["/archives/index.html","95cadc6ea0db60bc07d9b1421a12ea88"],["/categories/CPP/CPPBasics/index.html","7064659e5e4932106c0fc2009ea2d646"],["/categories/CPP/index.html","f80c81d48bc69ff6f0d386ad7f6d6fa9"],["/categories/CSharp/CSharpBasics/index.html","3c4c938551fbecff5cae3f430a8c55b5"],["/categories/CSharp/CSharpToolClass/index.html","4f99fbf01ee8b0603fbfe23bea605322"],["/categories/CSharp/index.html","2acf1d48a97e952e8eb603729556aca1"],["/categories/CSharp/page/2/index.html","88f7a7cb18223e64a862552d94d7e1f5"],["/categories/ComputerBasics/index.html","5837b9abb356dc9411499ab9f6362d86"],["/categories/ComputerGraphics/Games/index.html","83795720179604a48d32c72e59709ba0"],["/categories/ComputerGraphics/Physics-Based-Rendering/index.html","08686cd596ce3d2c9b5009dd0fe208c3"],["/categories/ComputerGraphics/index.html","2e5abd60fdd2b1c514fa74fe8b8a6b5d"],["/categories/ConfigurationFile/index.html","614caa955285b9a850c167a934152706"],["/categories/DesignPatterns/index.html","355af9f4a956de91a9d36543cd74c56d"],["/categories/DesignPatterns/page/2/index.html","e89978b164a2fab024ea59eab691b759"],["/categories/DesignPatterns/page/3/index.html","eda0eb56713f407372286147a637f91c"],["/categories/Lua/index.html","8d8d7a4cc7c37d0e961684bff76fb2c9"],["/categories/RegularExpression/index.html","4cd4226cb0b50bd9f6f6d92cd4d3feb5"],["/categories/Shoka/index.html","35f3e337a5122c98e4eece4bacfdabc2"],["/categories/Unity/UnityBasics/index.html","44118cbd821353bf406a51723fdd0de4"],["/categories/Unity/UnityFramework/index.html","9755b0ca2a8b5d8380baf6b0dcafb2dd"],["/categories/Unity/UnityGames/Unity2DGames/index.html","4cd7555fbf77ee8793d0b30c0cc8d0a6"],["/categories/Unity/UnityGames/index.html","c10317394bbbca7be74f8a30fcba14c5"],["/categories/Unity/UnityRender/UnityShader/index.html","6e97b5b249d38199b7542ee3453ea947"],["/categories/Unity/UnityRender/UnityShaderBasics/index.html","dadcdc19edfd17b395d49776aee601f9"],["/categories/Unity/UnityRender/index.html","0c79bbc63aa17ab8f1ee9b07c34fdd27"],["/categories/Unity/UnityToolClass/index.html","705ab1adf545d7b63e8d854cd9068d1d"],["/categories/Unity/UnityToolClass/page/2/index.html","0c2838343ecff038b83943f42ba01c4e"],["/categories/Unity/index.html","eb3e67b585ba2a93ea42ed0f771f048e"],["/categories/Unity/page/2/index.html","4ea78f8278357a49a3b2f34f9280690a"],["/categories/Unity/page/3/index.html","952486c66a6c81a98b19979c5bebadc2"],["/categories/index.html","0d2be6445f6f6d2dbe102e3ca361af9d"],["/css/app.css","31e2c5482e9a134bf08cb0c53688b95b"],["/css/comment.css","986b0de1d0f4b1d97ed59c82fb2259e6"],["/css/mermaid.css","72633d6954fc748b2e5d6230036db1c4"],["/friends/index.html","32bdfa03f3ebd6af6f1efa94f6584e1b"],["/games/index.html","2578bbe9bb7fa4138b4be684f5a0f385"],["/images/404.png","52d6ca721e50bf3fd2f09e0d2ebe6f6c"],["/images/algolia_logo.svg","fd40b88ac5370a5353a50b8175c1f367"],["/images/alipay.png","450fb18bd4e8041c49ced8f9c6a27fbf"],["/images/apple-touch-icon.png","c7e8e0062b8300b2134e6ae905db522b"],["/images/avatar.jpg","963522a511427c8366e6f29bc2b36ebd"],["/images/logo.svg","9fa6ef06ed8e8abf09a6197688bef461"],["/images/paypal.png","3652ad75520a9765da95f1408c4d3981"],["/images/play_disc.png","13a96370213881a22cfaa05bcaf1953c"],["/images/play_needle.png","ed199c599562491c1c27de4a8f3daa6f"],["/images/search.png","e576cdbf6d4df3f4587202d4795e0887"],["/images/wechatpay.png","a0cea8dd56607e6f4b5b5330a1669960"],["/index.html","642a95ce395d399efd5f59c74cf691be"],["/js/app.js","a113d4a0fcf522e31e0484a0c7a0708c"],["/page/2/index.html","bb6d73e274a815b7bc5633bc126b6e53"],["/page/3/index.html","879358b46ec6bfba56a199a9732f637c"],["/page/4/index.html","82427476813b03505144f9889f1c65f1"],["/page/5/index.html","d58376e5b896cf0c87c2615c38c2576c"],["/page/6/index.html","03b2bee286343a736fd4a7223192a25b"],["/page/7/index.html","a4b6868258b5d459d66b3bf1b81427ca"],["/page/8/index.html","91fdb904777ae7016d4e331d2fdf65b1"],["/page/9/index.html","0a54978324b9748e2690bbfaeb6b5e6d"],["/sw-register.js","810978d169406a0b2bfdb0febcf67e72"],["/tags/2DGames/index.html","85dda35e0294c854dd3fad3bca41b464"],["/tags/CPP/index.html","afebe0d3c5ee48c3634ee84008e6d7c3"],["/tags/CSharp/index.html","bf0c0995a5f456f92ab48687dc645941"],["/tags/CSharp/page/2/index.html","c7d207faf62a216490cbfad433fe6c5c"],["/tags/ComputerGraphics/index.html","148f095b28389790b092a2e716da655e"],["/tags/ConfigurationFile/index.html","38c76cd78088ebce6326ab2ce25c1e70"],["/tags/DesignPatterns/index.html","341c95749835784ffdaffa7a84f029fe"],["/tags/DesignPatterns/page/2/index.html","8f91f80239941cd8b7a153fdd9418db7"],["/tags/DesignPatterns/page/3/index.html","ee89332c40db373624c57994417dc4bc"],["/tags/Games101/index.html","a469a88b4113bc71345bcec4a615d62d"],["/tags/Lua/index.html","e8947eb6e1aa4c49a3c769e7b25192f4"],["/tags/Physics-Based-Rendering/index.html","0cf1f86eee00777038db3255dc5250f0"],["/tags/Shoka/index.html","604b8b9dcf64177f2c60246b645af8a4"],["/tags/Unity/index.html","599d51f436e6227541b6bba3b27a76c2"],["/tags/Unity/page/2/index.html","b5a8ce84a6a6b7a8c61e800a156c6f72"],["/tags/Unity/page/3/index.html","bcf5fb70811c0cc98feaab689e48f955"],["/tags/UnityShader/index.html","f95cd37da0f2066d89a94e036e6f24d6"],["/tags/UnityUI/index.html","c85ee448f24cb12d16fda0268c15aaee"],["/tags/index.html","833bcbd7570085abfa07c160bc3266bb"],["/tags/操作系统/index.html","2ccd9e1cda4dadbcb18dddd9afaa8dd2"],["/tags/数据结构/index.html","eae44d8c5a65b1c0fafaa2638b056ffa"],["/tags/正则表达式/index.html","51d8f3beaf40084c4f42d962e2ee440d"],["/tags/配置文件/index.html","720f64f5b8bd8406fbcb0fe45e2fd1b4"]];
var cacheName = 'sw-precache-v3--' + (self.registration ? self.registration.scope : '');
var firstRegister = 1; // 默认1是首次安装SW， 0是SW更新


var ignoreUrlParametersMatching = [/^utm_/];


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var cleanResponse = function (originalResponse) {
    // 如果没有重定向响应，不需干啥
    if (!originalResponse.redirected) {
        return Promise.resolve(originalResponse);
    }

    // Firefox 50 及以下不知处 Response.body 流, 所以我们需要读取整个body以blob形式返回。
    var bodyPromise = 'body' in originalResponse ?
        Promise.resolve(originalResponse.body) :
        originalResponse.blob();

    return bodyPromise.then(function (body) {
        // new Response() 可同时支持 stream or Blob.
        return new Response(body, {
            headers: originalResponse.headers,
            status: originalResponse.status,
            statusText: originalResponse.statusText
        });
    });
};

var createCacheKey = function (originalUrl, paramName, paramValue,
    dontCacheBustUrlsMatching) {

    // 创建一个新的URL对象，避免影响原始URL
    var url = new URL(originalUrl);

    // 如果 dontCacheBustUrlsMatching 值没有设置，或是没有匹配到，将值拼接到url.serach后
    if (!dontCacheBustUrlsMatching ||
        !(url.pathname.match(dontCacheBustUrlsMatching))) {
        url.search += (url.search ? '&' : '') +
            encodeURIComponent(paramName) + '=' + encodeURIComponent(paramValue);
    }

    return url.toString();
};

var isPathWhitelisted = function (whitelist, absoluteUrlString) {
    // 如果 whitelist 是空数组，则认为全部都在白名单内
    if (whitelist.length === 0) {
        return true;
    }

    // 否则逐个匹配正则匹配并返回
    var path = (new URL(absoluteUrlString)).pathname;
    return whitelist.some(function (whitelistedPathRegex) {
        return path.match(whitelistedPathRegex);
    });
};

var stripIgnoredUrlParameters = function (originalUrl,
    ignoreUrlParametersMatching) {
    var url = new URL(originalUrl);
    // 移除 hash; 查看 https://github.com/GoogleChrome/sw-precache/issues/290
    url.hash = '';

    url.search = url.search.slice(1) // 是否包含 '?'
        .split('&') // 分割成数组 'key=value' 的形式
        .map(function (kv) {
            return kv.split('='); // 分割每个 'key=value' 字符串成 [key, value] 形式
        })
        .filter(function (kv) {
            return ignoreUrlParametersMatching.every(function (ignoredRegex) {
                return !ignoredRegex.test(kv[0]); // 如果 key 没有匹配到任何忽略参数正则，就 Return true
            });
        })
        .map(function (kv) {
            return kv.join('='); // 重新把 [key, value] 格式转换为 'key=value' 字符串
        })
        .join('&'); // 将所有参数 'key=value' 以 '&' 拼接

    return url.toString();
};


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var hashParamName = '_sw-precache';
var urlsToCacheKeys = new Map(
    precacheConfig.map(function (item) {
        var relativeUrl = item[0];
        var hash = item[1];
        var absoluteUrl = new URL(relativeUrl, self.location);
        var cacheKey = createCacheKey(absoluteUrl, hashParamName, hash, false);
        return [absoluteUrl.toString(), cacheKey];
    })
);

function setOfCachedUrls(cache) {
    return cache.keys().then(function (requests) {
        // 如果原cacheName中没有缓存任何收，就默认是首次安装，否则认为是SW更新
        if (requests && requests.length > 0) {
            firstRegister = 0; // SW更新
        }
        return requests.map(function (request) {
            return request.url;
        });
    }).then(function (urls) {
        return new Set(urls);
    });
}

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return setOfCachedUrls(cache).then(function (cachedUrls) {
                return Promise.all(
                    Array.from(urlsToCacheKeys.values()).map(function (cacheKey) {
                        // 如果缓存中没有匹配到cacheKey，添加进去
                        if (!cachedUrls.has(cacheKey)) {
                            var request = new Request(cacheKey, { credentials: 'same-origin' });
                            return fetch(request).then(function (response) {
                                // 只要返回200才能继续，否则直接抛错
                                if (!response.ok) {
                                    throw new Error('Request for ' + cacheKey + ' returned a ' +
                                        'response with status ' + response.status);
                                }

                                return cleanResponse(response).then(function (responseToCache) {
                                    return cache.put(cacheKey, responseToCache);
                                });
                            });
                        }
                    })
                );
            });
        })
            .then(function () {
            
            // 强制 SW 状态 installing -> activate
            return self.skipWaiting();
            
        })
    );
});

self.addEventListener('activate', function (event) {
    var setOfExpectedUrls = new Set(urlsToCacheKeys.values());

    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return cache.keys().then(function (existingRequests) {
                return Promise.all(
                    existingRequests.map(function (existingRequest) {
                        // 删除原缓存中相同键值内容
                        if (!setOfExpectedUrls.has(existingRequest.url)) {
                            return cache.delete(existingRequest);
                        }
                    })
                );
            });
        }).then(function () {
            
            return self.clients.claim();
            
        }).then(function () {
                // 如果是首次安装 SW 时, 不发送更新消息（是否是首次安装，通过指定cacheName 中是否有缓存信息判断）
                // 如果不是首次安装，则是内容有更新，需要通知页面重载更新
                if (!firstRegister) {
                    return self.clients.matchAll()
                        .then(function (clients) {
                            if (clients && clients.length) {
                                clients.forEach(function (client) {
                                    client.postMessage('sw.update');
                                })
                            }
                        })
                }
            })
    );
});



    self.addEventListener('fetch', function (event) {
        if (event.request.method === 'GET') {

            // 是否应该 event.respondWith()，需要我们逐步的判断
            // 而且也方便了后期做特殊的特殊
            var shouldRespond;


            // 首先去除已配置的忽略参数及hash
            // 查看缓存简直中是否包含该请求，包含就将shouldRespond 设为true
            var url = stripIgnoredUrlParameters(event.request.url, ignoreUrlParametersMatching);
            shouldRespond = urlsToCacheKeys.has(url);

            // 如果 shouldRespond 是 false, 我们在url后默认增加 'index.html'
            // (或者是你在配置文件中自行配置的 directoryIndex 参数值)，继续查找缓存列表
            var directoryIndex = 'index.html';
            if (!shouldRespond && directoryIndex) {
                url = addDirectoryIndex(url, directoryIndex);
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 仍是 false，检查是否是navigation
            // request， 如果是的话，判断是否能与 navigateFallbackWhitelist 正则列表匹配
            var navigateFallback = '';
            if (!shouldRespond &&
                navigateFallback &&
                (event.request.mode === 'navigate') &&
                isPathWhitelisted([], event.request.url)
            ) {
                url = new URL(navigateFallback, self.location).toString();
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 被置为 true
            // 则 event.respondWith()匹配缓存返回结果，匹配不成就直接请求.
            if (shouldRespond) {
                event.respondWith(
                    caches.open(cacheName).then(function (cache) {
                        return cache.match(urlsToCacheKeys.get(url)).then(function (response) {
                            if (response) {
                                return response;
                            }
                            throw Error('The cached response that was expected is missing.');
                        });
                    }).catch(function (e) {
                        // 如果捕获到异常错误，直接返回 fetch() 请求资源
                        console.warn('Couldn\'t serve response for "%s" from cache: %O', event.request.url, e);
                        return fetch(event.request);
                    })
                );
            }
        }
    });









/* eslint-enable */
