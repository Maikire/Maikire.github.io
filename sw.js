/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/2023/01/01/Shoka/邮箱与头像绑定/index.html","b914c8e2fced93138a9e1ca22c75339c"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/WallManger.png","eb9142fecb8bfb0fdb5adcabcad0ebc8"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/components.png","bcb5787d295c56fb04dbef440d7a4256"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/index.html","c67504c234e8063653fdbd22b0c336ef"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/interface.gif","b39c66c21577b2fe05c6bfa5b2379deb"],["/2023/03/20/CSharp/CSharpBasics/CSharp基础笔记/index.html","696ff45884eac63f8b1dc90707962284"],["/2023/03/20/DesignPatterns/设计模式/index.html","c0242a8881d07fbaeb089ecfb7c686e2"],["/2023/03/21/CSharp/CSharpToolClass/JSON解析/index.html","ece3c9255313d7531eca6ade640e86a7"],["/2023/03/24/DesignPatterns/单例模式/index.html","3ec1775593907dff34829dc541eb8354"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/AllUI.png","aa4c07c3cc9264982f7d9bea117000d4"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/Demo.gif","83d5e1fce7b9b15567bf5f0a8f01eeae"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartButton.png","d0a257058e2f8baf98be0f8dd29d039d"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartCanvas.png","2fd0b3b88e859bf9f0a349fc3dd83a15"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/UI.png","6ececa7e63a89c602f10e6627e9b595c"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/diagram.png","fef096c7776b43b064a80f6a4c31b8ab"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/index.html","9bbcb0ce1cdc869c0b1599874f64f718"],["/2023/03/24/Unity/UnityToolClass/变换组件助手类/index.html","640503bffa64a75a739d539e83a14899"],["/2023/03/27/CSharp/CSharpToolClass/数组助手类/index.html","80e183c1885f701c3096a39f63f317c7"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo1.png","93573a14611e1c1ae5787012d2fda235"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo2.png","2c4e5fb274c00e177ea3dc18da0c40ea"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/index.html","e7c9a3cc771b414d823fa68a4d5d865e"],["/2023/03/28/CSharp/CSharpBasics/事件（Event）/index.html","9375bfda81de7e860f722cddd093a1ed"],["/2023/03/28/CSharp/CSharpBasics/反射（Reflection）/index.html","b0c8ab39b0f55e21b652fbed61508bcd"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/index.html","b70e396ee9cfeabe89630fda25cc1491"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/03/28/CSharp/CSharpBasics/枚举器（Enumerator）/index.html","689ca9de5af2539edca1e16f27cd95be"],["/2023/03/28/Unity/UnityBasics/协同程序（Coroutine）/index.html","4c76e51b89abdbcb5d59f4b34edb8cce"],["/2023/04/13/Unity/UnityToolClass/对象池/index.html","bc07f6cd46559f5d485ffdb197e1876c"],["/2023/04/13/Unity/UnityToolClass/生成资源配置文件/index.html","0e5a54bb2303c4fd75003ed5ba5c7173"],["/2023/04/13/Unity/UnityToolClass/资源管理器/index.html","dad22a28a4fe1dcb958e76dc20ad244d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/01.png","dcb68864d5c5f86c347207ffa7d2269c"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Animator.png","1100f576caebb2f8867c91655a81320e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/ClassDiagram.png","9001338875a1c5a32626fa7426bd5434"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_1.png","c104bb9d288af719a9fc67c4180d0096"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_2.png","ca33122ce93dcce1db7dd52ee39f6e1d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_3.png","b4ac04568ccc3e4254c9e6dfaacdeb76"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_4.png","97572bee2cd5bf33a26a0a9b93b9f4e0"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_0.png","3ac5f9c887f567e29dc0b4cd9ef66071"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_1.png","87a841e834594f2e817c7408bbfb5700"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Deployer.png","11d79f0ca1808d4f423bc355b16d2825"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Plan.png","043644706819306edfe01e4a04f2f07e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/SkillPrefab.png","81bcd7c6845daa6778daf05c1c3104a5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI.png","d7be31c5c9016542a41e7fd765cfcef5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI_1.png","72f96ebe3fee2aa83cc407606ee5535d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/index.html","fa5c82aff552dce3f3b9a8f34b69163c"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/result.gif","0446b2c71265f224b49d966c7e89b358"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/Character.png","b4967729b201a2cc1a4ad6e1dc6fcf6b"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/index.html","e1ef275a6bb7be003b642ae19c9d899a"],["/2023/05/26/Unity/UnityFramework/有限状态机/1.png","defd30935c868e84b0d657e2e3c244a8"],["/2023/05/26/Unity/UnityFramework/有限状态机/2.png","0c893d7af49183e0bcad0d92b4f9fbc5"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_0.png","c5b08b6accf3ea54b5bd3e035799931e"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_1.png","90bebf97e7408fcdb22e430c98889476"],["/2023/05/26/Unity/UnityFramework/有限状态机/config.png","d79f23afa181343dab276893e53ddefb"],["/2023/05/26/Unity/UnityFramework/有限状态机/demo.gif","7670a5e0c113934c685efd1f293ba025"],["/2023/05/26/Unity/UnityFramework/有限状态机/diagram.png","5a46ec7c3f9681c42abac478011719f0"],["/2023/05/26/Unity/UnityFramework/有限状态机/index.html","4afbdc18794ef429342e534c7f647c89"],["/2023/05/26/Unity/UnityToolClass/配置文件读取器/index.html","bb356d1d8eafc838d7f8b26af7f81703"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/Diagram.png","87a9ca4fecaabba9d9004711f533616d"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/index.html","d653a0724501dd4062075f578d5dc695"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Architecture.png","cbe6e3cba8adcf17d9f6771579dfcfde"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram.png","a089b8c3ea9e4ea6686dd1375bb4a086"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram_1.png","9948a4a8fb62bd76f2f2a143db383aa9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client.png","dee54b0d83ba2df4ea9ba27659e0d0a9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientLogIn.png","c684cd63f5152b62e8a2dcc7a1c8c10c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientSever.png","939c37b4c2f1a95ec9148ac2b746b5dd"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client_1.png","9539982c908f362e5fcb1706e739869f"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/GameManger.png","1d4fb949211eeb6ca3c2bbdfe38ede39"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/LogIn.png","5369c55cd53e4e70b2d8121fb2f73ad3"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Protocol.png","593686d32ec9439d2b882e313d10dd9c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever.png","26ec6d9b8d41e44de70428b5ed143333"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/SeverLogIn.png","9c7f82fedb9240e482ac639f12365655"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever_1.png","9634c0d4a2b3b46762c23ad2e23603f4"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test.png","b54d55862a890c2de37798a801f5d37c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test_1.png","407edc6a7b775a3d83d7438a9f92e78d"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/index.html","0a9271f7625f0dfcaa09f9a7f6c07a41"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/demo.gif","30c288e0d25ec3cbe9f7f9ffdd3fd670"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/index.html","39f57cf39d38a3bb8b54d396ec407550"],["/2023/06/24/CSharp/CSharpBasics/异常处理（Exception）/index.html","1474eedf0f4d4297772d536ecde18df4"],["/2023/06/24/CSharp/CSharpBasics/特性（Attribute）/index.html","b231e53c3e45f45bd29ddc3fb7e6c55e"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/Exception.png","696d2a42d10a0ae877b62f573d2345b8"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/index.html","7bd945b5efca780e2415f4564c1f459f"],["/2023/07/17/DesignPatterns/工厂方法模式/ClassDiagram.png","a090594ba44daa612bd6c8bf5dd51db6"],["/2023/07/17/DesignPatterns/工厂方法模式/index.html","1b1213a7b1de3f2a2305f623829355e7"],["/2023/07/17/DesignPatterns/工厂模式/ClassDiagram.png","b5dc500c4eb62500b2bcfeb14c8c2f57"],["/2023/07/17/DesignPatterns/工厂模式/index.html","0e1502c76c05bb81d0f887636a981ac0"],["/2023/07/18/DesignPatterns/代理模式/ClassDiagram.png","d3f98f5eb0ecd11512fda4090be25996"],["/2023/07/18/DesignPatterns/代理模式/index.html","320627107957327804626cf3a1e3bd17"],["/2023/07/18/DesignPatterns/策略模式/ClassDiagram.png","4520a8224b6ed899da0d91d166e7fcaa"],["/2023/07/18/DesignPatterns/策略模式/index.html","4139c527ab4e792229337fc7802b9f6d"],["/2023/07/18/DesignPatterns/装饰器模式/ClassDiagram.png","332a2abdb9291e995ddb07f76452ca6b"],["/2023/07/18/DesignPatterns/装饰器模式/index.html","a34e5de7dc42d1fd6acde215857112ba"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram1.png","b8fca12734643c7f8e8fdcab4db4d8f6"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram2.png","39a272fdc7e5573a92ca117363595c54"],["/2023/07/20/DesignPatterns/原型模式/index.html","a436ed46128663a1e4e10be0cd8e1b15"],["/2023/07/21/DesignPatterns/外观模式/ClassDiagram.png","bf136bff03e838bfc850181065ea353c"],["/2023/07/21/DesignPatterns/外观模式/index.html","ce7dc215c71290ae76f87064699c73fc"],["/2023/07/21/DesignPatterns/模板模式/ClassDiagram.png","46a081aff8abad116703c59cf11706e4"],["/2023/07/21/DesignPatterns/模板模式/index.html","dc0fee8d70e85fc35cac02a8e08e2a1e"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/2DSprite.png","983c8799f94b2d74787ba79b0971ecd4"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/CreateSpriteAtlas.png","e63c4671801c2c659b9df0859308363a"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Sprite.png","c504d7ae2417325869d4fb2d91521d2b"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlas.png","eb20a9740afc011afdac7435a3c5c896"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlasSet.png","3e490319c67ef4c9ba5755a9a94393d6"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Texture.png","aaac39cab16a7e81211cb7caf93a2d83"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/TurnOnBatching.png","2bffa5df1d16ed036485a9766e325e41"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/index.html","6e3221b5a20c0a99fefb53cf10f066e8"],["/2023/07/21/Unity/UnityBasics/meta文件/index.html","29ac4c1bad98fc120ab5beeac4b4b287"],["/2023/07/22/DesignPatterns/建造者模式/ClassDiagram.png","cf795abc7b85de28bb02b5e40473f0b3"],["/2023/07/22/DesignPatterns/建造者模式/index.html","c093f9caeb954fb32c7b2a54ebd7b126"],["/2023/07/23/DesignPatterns/观察者模式/ClassDiagram.png","2ab4da1f175a097ef7b31d26109640ed"],["/2023/07/23/DesignPatterns/观察者模式/index.html","5741f5ceabc30756fea2cd8e9a90fbbc"],["/2023/07/24/DesignPatterns/抽象工厂模式/ClassDiagram.png","92290d232481bb6ebd6b88006ebd7e6c"],["/2023/07/24/DesignPatterns/抽象工厂模式/index.html","fcee2ae4dd73b4653ef59b71eeeb3bf8"],["/2023/07/25/DesignPatterns/状态模式/ClassDiagram.png","e6803ec7aabf9450412b386c86ff0e9e"],["/2023/07/25/DesignPatterns/状态模式/index.html","611943874877035f666457b9ea7e384b"],["/2023/07/26/DesignPatterns/适配器模式/ClassDiagram.png","583ba719433b7021543b7269c753367e"],["/2023/07/26/DesignPatterns/适配器模式/index.html","1efb044124155048f30a69a339161a2e"],["/2023/07/27/DesignPatterns/备忘录模式/ClassDiagram.png","50592ac818e2b706cbde8bda79a410ea"],["/2023/07/27/DesignPatterns/备忘录模式/index.html","ef887e8556090bf1a186b33a90156d05"],["/2023/07/28/DesignPatterns/组合模式/ClassDiagram.png","19a5675a5e725660986cb3249fbeb6e8"],["/2023/07/28/DesignPatterns/组合模式/index.html","f1a5642314bf721ae07f86cfb37b930c"],["/2023/07/29/DesignPatterns/命令模式/ClassDiagram.png","61159b6ac777523568bdb5e99da8252d"],["/2023/07/29/DesignPatterns/命令模式/index.html","8248eedd91d506c9e9609efe380c1cf3"],["/2023/07/29/DesignPatterns/桥接模式/ClassDiagram.png","0a7d9aaa500e43b7fbfbbbfad445179c"],["/2023/07/29/DesignPatterns/桥接模式/index.html","50472d1658300add6da510c7b733615c"],["/2023/07/29/DesignPatterns/迭代器模式/ClassDiagram.png","b2eaed8170b88ba5c21650dfa1be1431"],["/2023/07/29/DesignPatterns/迭代器模式/index.html","ef6ec5702f436a10d44246fb04f09a1a"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/index.html","e5afcaf9e2708dc6b992cec9b7430f1c"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/FourHandshake.png","f937274e5b0e67c60832e7301d8ef861"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/ThreeHandshake.png","2bd8942232eb941915130f16cdca9179"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/UDPAndTCP.png","e2a29280526447d52f663ad20fcd40e8"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/index.html","e3081fd900a66f769f3ccffdce5c1575"],["/2023/07/30/DesignPatterns/中介者模式/ClassDiagram.png","a4d25b77f76b818d1103d4efe52ac281"],["/2023/07/30/DesignPatterns/中介者模式/index.html","84ed1a25b497d23847dd70d3676c1f68"],["/2023/07/30/DesignPatterns/责任链模式/ClassDiagram.png","fe6cf0e02b814ce24a2ceb3b34eaee64"],["/2023/07/30/DesignPatterns/责任链模式/index.html","2e76eea5dbb1d012ffc49e420ccb1718"],["/2023/07/31/DesignPatterns/MVC模式/ClassDiagram.png","c5e977c76f76689248ab5b183e531ebd"],["/2023/07/31/DesignPatterns/MVC模式/index.html","7f1d735c83907978efe0e49cd1c87b9b"],["/2023/07/31/DesignPatterns/享元模式/ClassDiagram.png","4594f6a5e43424ba0e1b56fc7d67f9c9"],["/2023/07/31/DesignPatterns/享元模式/index.html","f6c2012dd58d8fa44e0b22dffbfac57b"],["/2023/07/31/DesignPatterns/解释器模式/ClassDiagram.png","ecf7f588e0ffe6537396f97d8534670f"],["/2023/07/31/DesignPatterns/解释器模式/index.html","593444bce5cf2b516953763c87dc89fe"],["/2023/07/31/DesignPatterns/访问者模式/ClassDiagram.png","710efb91081afd40106f07035796ba6b"],["/2023/07/31/DesignPatterns/访问者模式/index.html","8b4538298b974211e6543e28f69c9114"],["/2023/08/02/ConfigurationFile/JSON/index.html","ff5f3f3332ae8c2bda42552b1f3eb567"],["/2023/08/02/ConfigurationFile/YAML/index.html","a3bee960c8269373d4d49b75ecc57b39"],["/2023/08/07/ConfigurationFile/XML/index.html","9cb5f819127763b7aad7826fdfec58f2"],["/2023/08/14/Unity/UnityToolClass/Sqlite助手/index.html","b5757912ab9d70faed573b573381474d"],["/2023/08/14/Unity/UnityToolClass/路径助手/index.html","120bc1940ff56f30084ae1a2b788af3f"],["/2023/08/21/Unity/UnityToolClass/加载场景管理器/index.html","b294f30cf676afb8269613435432f9ac"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_1.png","7d346a0f9e4a26bce4bf5a85c0e7686e"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_10.png","d255ab7b0bed1fa0ea70bf7115d35186"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_11.png","aca91059e2b3c1723737446409e2782c"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_12.png","7b77a0ef9df8394e5a8fe696c7a27b65"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_13.png","768e584c40f1e579c1d66904a8266cfd"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_2.png","437f5ab67fe8c88506ea3322e7d2a35b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_3.png","52fdbc9d7da952352ed35959364977af"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_4.png","231fad4b2db021fc1581501a422eaa9b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_5.png","fc3d4897f693e95ee02b219f7e033faf"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_6.png","cc2a8406db63f3b13e4d4c3d1971d018"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_7.png","35d8346f38abd4c92611292fee319a56"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_8.png","157fbfb62dea1c39ccb74c49bbd30d97"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_9.png","87442d4255bcf3f4d697ba857b96a655"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/index.html","5832ed293e7bf1b98c6719a2fa3fc861"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_0.png","bf706d1b76f6746d342c208a6a40a621"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_1.png","1fde433ef6991c592a1d13c2048a7376"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_2.png","e6d1eff651021d0356f62a0a7fc25386"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_3.png","24b8af01496eb16163a89f2818472d51"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_4.png","582b3d2371da5be24ea6298967136ceb"],["/2023/12/03/Unity/UnityBasics/群落算法/demo.gif","1902bc6ed15f85e00a5d343fa09d11af"],["/2023/12/03/Unity/UnityBasics/群落算法/index.html","f76e84c7c80c5dcd6bdae8e9864dbf7e"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB.png","6a55c8fd10f7d27164f904fd094336b0"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB_1.png","c4a5972fff39f1e5613e6261615f7816"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/index.html","eb1fd23ececc72ae08e3e408bd75ac1f"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/Install.png","1322766984bba19010952dea15dadd98"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/NetworkManager.png","0ef18d6b9cdea2612e1e7b0f04795c14"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/UnityTransport.png","00361bc613110458c868182d9996ad06"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/demo.gif","38d242b3640e0a1df85ee5c8ea32cbd8"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/index.html","76bafd0cc1f7f39a1859bb8494a96a6f"],["/2024/09/01/Shoka/Shoka主题的数学公式/index.html","c69d01aa67d6fc8853658ad242c3e605"],["/2024/10/01/ComputerBasics/操作系统/21153508.jpg","6ef415b94914ae3b0113208857273d19"],["/2024/10/01/ComputerBasics/操作系统/21153559.jpg","5baac56eacafb02be621d048b194d62f"],["/2024/10/01/ComputerBasics/操作系统/21153618.jpg","ef95035804e9171d8c2b4d1709450e8f"],["/2024/10/01/ComputerBasics/操作系统/21153955.jpg","1144adac7f8c94cdee6da0215ad92d4a"],["/2024/10/01/ComputerBasics/操作系统/21154820.jpg","14ead7bf8b373a817695461c2066c37a"],["/2024/10/01/ComputerBasics/操作系统/21155618.jpg","c2e8b18ebdd0e98f5ec005dea413e3d6"],["/2024/10/01/ComputerBasics/操作系统/21155951.jpg","e6e8fdd5149278370df2a5b5546e7aa1"],["/2024/10/01/ComputerBasics/操作系统/21161802.jpg","87ee19b888f158311fa2c87efc9c2fa9"],["/2024/10/01/ComputerBasics/操作系统/21162509.jpg","e14568c6332eaf0f2542bb91fd3463a9"],["/2024/10/01/ComputerBasics/操作系统/21163807.jpg","e631b3d87548dc91531813c92cc016b0"],["/2024/10/01/ComputerBasics/操作系统/21164812.jpg","627c81e59ce91a831f3d11ba9e37443a"],["/2024/10/01/ComputerBasics/操作系统/21165304.jpg","10da8cb5129a63579d9eab103feb64d5"],["/2024/10/01/ComputerBasics/操作系统/21181059.jpg","e0a6bc3a503989fe2a2c2c803057fd31"],["/2024/10/01/ComputerBasics/操作系统/21185753.jpg","3e367d8a0e6d3d89af45dc07e289c9df"],["/2024/10/01/ComputerBasics/操作系统/21193468.jpg","071b3e5267b4e188e752faae781298cf"],["/2024/10/01/ComputerBasics/操作系统/212328366.jpg","ea3a21fff5c3125ca61651326d769be2"],["/2024/10/01/ComputerBasics/操作系统/213081351.jpg","c89838967d70c204a3b7ab982660d1a3"],["/2024/10/01/ComputerBasics/操作系统/215522977.jpg","ea2ca3770518f038eefa4843286df859"],["/2024/10/01/ComputerBasics/操作系统/215522978.jpg","a8c41a1f4aae08e94f74167aa57c5f31"],["/2024/10/01/ComputerBasics/操作系统/21553429.jpg","12fd8bddf703ce81f875f31219c73f34"],["/2024/10/01/ComputerBasics/操作系统/217713731.jpg","fc6a0f344900d9a8d13c5562243bc6d7"],["/2024/10/01/ComputerBasics/操作系统/217731751.jpg","bd9e7c1429c4e5eff1416995b7b75be0"],["/2024/10/01/ComputerBasics/操作系统/217739518.jpg","fd5372514c73c821b2f62f4e72a667bf"],["/2024/10/01/ComputerBasics/操作系统/index.html","d3c88489e8e79f949d79e48a2ecc12cd"],["/2024/10/01/ComputerBasics/数据结构/21143565.jpg","189329362ef24f3207c672649723422a"],["/2024/10/01/ComputerBasics/数据结构/21192521.jpg","cd809380c82f806186f4c91386413222"],["/2024/10/01/ComputerBasics/数据结构/21192522.jpg","f40350ab92c5d1500728995317f97112"],["/2024/10/01/ComputerBasics/数据结构/21192565.jpg","d92540ccc695436121e67baf8a79da95"],["/2024/10/01/ComputerBasics/数据结构/21292565.jpg","eeff08331ab1954886fcf72fce95829a"],["/2024/10/01/ComputerBasics/数据结构/index.html","b923c4380fd105893dfb0064936f07aa"],["/2025/01/10/RegularExpression/正则表达式/index.html","ea3ddc8c2db27331f7a384afb05de056"],["/2025/01/20/Lua/Lua/Stack.png","206e1d92f046f24ffca051e54212f52f"],["/2025/01/20/Lua/Lua/index.html","900bc8a647a54471650bfd4324100ef5"],["/2025/02/12/Lua/Lua + CSharp/index.html","7c1003e6247077098e020425f2d65406"],["/2025/08/20/Unity/UnityFramework/行为树/ClassDiagram.png","0903ea1297092d38162ba2d8198ed03e"],["/2025/08/20/Unity/UnityFramework/行为树/component.png","31bf183eb61fbc43f122c79a1ed086e5"],["/2025/08/20/Unity/UnityFramework/行为树/demo.gif","81834f584b019bc46a0578e95f6d2c85"],["/2025/08/20/Unity/UnityFramework/行为树/index.html","059f1ffba14b25fc1648d83fec10bea8"],["/2025/11/11/CPP/CPPBasics/CPP基础笔记/index.html","eb546f769957c8fd836fa591563561d8"],["/2026/02/20/ComputerGraphics/Physics-Based Rendering/基于物理的渲染/index.html","efe185596dfbfb61f3ea74331981ded0"],["/2026/02/21/ComputerGraphics/Physics-Based Rendering/双向反射分布函数（BRDF）/index.html","bf9dbe48d04ca141ec125a34d69a513d"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/1.jpg","a4b46edc96c3134ad66ee6cc7b30d5e4"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/2.jpg","cc9b335484c3dfef43be777c3d82aadb"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/3.jpg","617f43aa73c15ed9a9d70d5f5752b232"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/index.html","fdc1a1a5cb5d751b3ea9482f9e84d5f2"],["/2026/03/01/ComputerGraphics/Physics-Based Rendering/Kulla-Conty 多次散射补偿/index.html","45046abdbef79ea588e703c957511964"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/1.jpg","5b5b0274aadafbd7854f2fed2b34ecd5"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/index.html","cc22fe2358d3508c5f24c6b7e3e9820e"],["/2026/07/06/ComputerGraphics/Games/Games101 笔记/index.html","9e571457c57e76a4002cdae47bce411a"],["/2026/07/07/ComputerGraphics/Games/Games101 作业/index.html","398b9a9e23305fdae7db4ef5df6036e1"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/index.html","b6066113097a1eff42862df170c48548"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/machine.png","86daac4da0b1e49f620c73b5be2b60e1"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/test.png","79ceb2fcd2e969da36f63f705e0f4e3a"],["/2026/10/15/Unity/UnityFramework/存档框架/ApplyRestore.png","b9410f8df26437c80acbf963125847d4"],["/2026/10/15/Unity/UnityFramework/存档框架/ClassDiagram.png","9aa39299e885f38f11db3f9374ef2ee3"],["/2026/10/15/Unity/UnityFramework/存档框架/ModulePartitioning.png","f8387e9c9d63032a345ac1507cc78d49"],["/2026/10/15/Unity/UnityFramework/存档框架/SavingProcess.png","efb9273ace094e717330271b4ddeffaa"],["/2026/10/15/Unity/UnityFramework/存档框架/StateTransition.png","e99d244f3bf87a00905b784a7fadafb9"],["/2026/10/15/Unity/UnityFramework/存档框架/Web.png","33dc6a47d6fbfaaf039491908326e89b"],["/2026/10/15/Unity/UnityFramework/存档框架/index.html","028df190073ce8d1012fd055c8a7b81c"],["/404.html","73fc942261afb5323dcbbbf40af25d75"],["/CSharp/cover.jpg","8b14a18669706db1ba7aabf6262122df"],["/ComputerGraphics/cover.jpg","c0c7944442654e509d2f38e63e5ba125"],["/DesignPatterns/cover.jpg","1267e16720b538e5858cde934272ac5c"],["/Unity/cover.jpg","a6977360a270f82fbe0d11b0f2702337"],["/about/index.html","cc09b00af2514d0732127d5e3efd193b"],["/archives/2023/01/index.html","7af5d12ec70e8f6fbceff7a25b84b811"],["/archives/2023/03/index.html","62502646f18115e97717d4298a180d6f"],["/archives/2023/03/page/2/index.html","d44c3079f99b775a4b8c9ddf9985fafb"],["/archives/2023/04/index.html","17f3732b1fc20bdfbf10b35095dec8f1"],["/archives/2023/05/index.html","9d5e91e6801dac7791009f2bdc048d15"],["/archives/2023/06/index.html","c9485fab20f67bc9cfbe4e5bc58bd26c"],["/archives/2023/07/index.html","3b3e8cf77c441c37810b64eb3545eb2c"],["/archives/2023/07/page/2/index.html","cb95c3c4b24092ff7477c064cb4a7f84"],["/archives/2023/07/page/3/index.html","4beac2d1a67ee91386ff5e0fa078db14"],["/archives/2023/08/index.html","48f0027750df976c5b09289bb396cd27"],["/archives/2023/12/index.html","411b1f5131710a716b03a2aa3a61218e"],["/archives/2023/index.html","d63c71fd47b456afe7429d7af3caa374"],["/archives/2023/page/2/index.html","abf9fc4a837f747273720604aa59ba1c"],["/archives/2023/page/3/index.html","6cdd88fa045d7a65230b7f9bb7b51e96"],["/archives/2023/page/4/index.html","0142a374f5eb0541b6f6591f84bfe913"],["/archives/2023/page/5/index.html","b7b07ac539a9e0b7f338de3b149ad5c7"],["/archives/2023/page/6/index.html","9450d7160bef36f3b8e6f31f73077bae"],["/archives/2023/page/7/index.html","935b7564af9e1d43c67329fa592159c9"],["/archives/2024/01/index.html","b337f1be449ae11a688e9574b147cf40"],["/archives/2024/09/index.html","b28f9b041a27deeddaa8acd6db8b984d"],["/archives/2024/10/index.html","8b580770b20d7f8d2b95b6f91f0c9bba"],["/archives/2024/index.html","a2fdf9407d24ebcc1983e7c4022cc325"],["/archives/2025/01/index.html","0ab23c96976f68f790a927c15090cc60"],["/archives/2025/02/index.html","49a954f1b577c0961a7f91420b478d04"],["/archives/2025/08/index.html","9517870ce3eace8d5e2c4744d0cec979"],["/archives/2025/11/index.html","36ac61ddc7f1cd3f4e710a7819271cea"],["/archives/2025/index.html","88a02edfb9564e850d3db9d54c2eb39d"],["/archives/2026/02/index.html","d2e2fe0390700b1e3a9422614385a6e3"],["/archives/2026/03/index.html","402312c23cac20f40e5f6d87613b623f"],["/archives/2026/07/index.html","fcb1a43384a289f977a29473086c93bf"],["/archives/2026/08/index.html","c6d13b511b2fc91ff4afb042570511d6"],["/archives/2026/10/index.html","434e1f836e3d083f6d05ef16e4f79258"],["/archives/2026/index.html","9fc27b3dc7e5d8042d6c14d110960a15"],["/archives/index.html","659a2a796948102aefbc52159a022698"],["/categories/CPP/CPPBasics/index.html","7d05074c6bab770620602774fb71d871"],["/categories/CPP/index.html","f446642a719e9ea66d9b7e8151a2b537"],["/categories/CSharp/CSharpBasics/index.html","42bb47b7913942f752791f61ed090a4a"],["/categories/CSharp/CSharpToolClass/index.html","7732e3deb36b584162ae556b5f9a838b"],["/categories/CSharp/index.html","46b7decc4f82c680f3688b0b144b8735"],["/categories/CSharp/page/2/index.html","20e67c6b3741f3421b797dee80c453a0"],["/categories/ComputerBasics/index.html","0ffd89e9b36a03af560bebe06df9b8cd"],["/categories/ComputerGraphics/Games/index.html","297671665b7e140081d974fc0437e483"],["/categories/ComputerGraphics/Physics-Based-Rendering/index.html","47a177b3ca87b0550c4332067ff99de4"],["/categories/ComputerGraphics/index.html","4fce9ac55ef8a6c652571d80803c8906"],["/categories/ConfigurationFile/index.html","177d7f4317004b6f9bc682e07e589c6e"],["/categories/DesignPatterns/index.html","aece72a6faf4fe9a53ce637218933565"],["/categories/DesignPatterns/page/2/index.html","1babefdb44618085ffcf95915b5c22d4"],["/categories/DesignPatterns/page/3/index.html","5c115ba9f5dcd8d447d61f6de941ee5a"],["/categories/Lua/index.html","f94b7b2ec6cbe9910a92afdda25a9edd"],["/categories/RegularExpression/index.html","0a8197b7d42e12936eb80c9aaab8a193"],["/categories/Shoka/index.html","a400fceb0b66ec36dd48d3754a409437"],["/categories/Unity/UnityBasics/index.html","4b77bbefe11716c496dee1289729bb24"],["/categories/Unity/UnityFramework/index.html","f025a843a1193237a36ff7e6838cdf84"],["/categories/Unity/UnityGames/Unity2DGames/index.html","f0a43774601d49a57ecba12ceb3d7ced"],["/categories/Unity/UnityGames/index.html","05ffc594fc0563254ca82410582f8786"],["/categories/Unity/UnityRender/UnityShader/index.html","70d1d625fb8c8e54d273ebdda5b3bf45"],["/categories/Unity/UnityRender/UnityShaderBasics/index.html","23b951dfe711626f2b2f4e070d6a7673"],["/categories/Unity/UnityRender/index.html","3c028935b679a394376e6e9b9976bd0f"],["/categories/Unity/UnityToolClass/index.html","8fb170a62243b3ed696dc1a0737db5d4"],["/categories/Unity/UnityToolClass/page/2/index.html","57cd0c2303d21ec281b7f346625bc6f3"],["/categories/Unity/index.html","eb5f9260766e6018366a77d1637a387c"],["/categories/Unity/page/2/index.html","af7a4b5b383c7df23f76a67fa5ddf08e"],["/categories/Unity/page/3/index.html","ae5595b69ac690bd44663c6f7db9dad0"],["/categories/index.html","60b729fd1c887f328730e89e640c7904"],["/css/app.css","31e2c5482e9a134bf08cb0c53688b95b"],["/css/comment.css","986b0de1d0f4b1d97ed59c82fb2259e6"],["/css/mermaid.css","72633d6954fc748b2e5d6230036db1c4"],["/friends/index.html","0d0aaa4f045f68a3750cd0848fa24d4e"],["/games/index.html","ad3f170446d6d4af4217e404e779a156"],["/images/404.png","52d6ca721e50bf3fd2f09e0d2ebe6f6c"],["/images/algolia_logo.svg","fd40b88ac5370a5353a50b8175c1f367"],["/images/alipay.png","450fb18bd4e8041c49ced8f9c6a27fbf"],["/images/apple-touch-icon.png","c7e8e0062b8300b2134e6ae905db522b"],["/images/avatar.jpg","963522a511427c8366e6f29bc2b36ebd"],["/images/logo.svg","9fa6ef06ed8e8abf09a6197688bef461"],["/images/paypal.png","3652ad75520a9765da95f1408c4d3981"],["/images/play_disc.png","13a96370213881a22cfaa05bcaf1953c"],["/images/play_needle.png","ed199c599562491c1c27de4a8f3daa6f"],["/images/search.png","e576cdbf6d4df3f4587202d4795e0887"],["/images/wechatpay.png","a0cea8dd56607e6f4b5b5330a1669960"],["/index.html","6d8e0811152e165789968b1bfb1be66d"],["/js/app.js","a113d4a0fcf522e31e0484a0c7a0708c"],["/page/2/index.html","b703400c0fd9da7dffabb9606134ef71"],["/page/3/index.html","3fdf3df82c344e52072549559f8b64e2"],["/page/4/index.html","8d9806b2da9f039d4b8a4b32ce07b8b8"],["/page/5/index.html","ee798ca6e943c944c77fc764d352ed34"],["/page/6/index.html","a61871568b22e51101e19956bd91fe67"],["/page/7/index.html","2dba868590969459ef842e05e33227b7"],["/page/8/index.html","d381e0fe43daefffed8b5179fa08212a"],["/page/9/index.html","4417faa9dbff240f9affa48535a72285"],["/sw-register.js","581c3b2bcaaf6c13a0fd683f4f256043"],["/tags/2DGames/index.html","bbd21c3740d7f6d7064d95dabdde39e0"],["/tags/CPP/index.html","200510c2a5b47e0a3da89cc41bd4fe83"],["/tags/CSharp/index.html","7f1d2dba691f152fca4339a0d45e48f2"],["/tags/CSharp/page/2/index.html","ede3f35750559897130af3414e3e2abb"],["/tags/ComputerGraphics/index.html","53f4d85ab518500580fb23264c82f97e"],["/tags/ConfigurationFile/index.html","b434dfec48b91ef1585ca4953252d798"],["/tags/DesignPatterns/index.html","12e48f149087b3747ea12edf91e6c8b5"],["/tags/DesignPatterns/page/2/index.html","3ba2ddd438b0ed52761d3f923b7eea31"],["/tags/DesignPatterns/page/3/index.html","924da0147b5d5c537f2d5d5eb7b4ecb1"],["/tags/Games101/index.html","1177e4839962ca67a59c0c4747a4021f"],["/tags/Lua/index.html","9ff80a9df98b622c3154e9c1462cee2e"],["/tags/Physics-Based-Rendering/index.html","2c5eff11af2fb170ae088ca823f3629d"],["/tags/Shoka/index.html","ffb9589fd5d783910b2dbf88c8d9751d"],["/tags/Unity/index.html","446a1a07cf8155dbc9c5c3ff74b6f1a8"],["/tags/Unity/page/2/index.html","8577549c42d63d6ba9298d3430e4016d"],["/tags/Unity/page/3/index.html","e7b196f042f62c4b9e23fa0e2b179300"],["/tags/UnityShader/index.html","3cbf99ebdaf7a2438618ce240665d67f"],["/tags/UnityUI/index.html","d2b90e37d6597a0f9f6302009133599c"],["/tags/index.html","bd8ae950e8ba41a5f86c40efbb6115dc"],["/tags/操作系统/index.html","20f2f1159338bc03481edcdd754b4102"],["/tags/数据结构/index.html","682608c1c6fbc4e5e41f099e94c9c647"],["/tags/正则表达式/index.html","881c09be51249f95222f1e1dc7ae5ad2"],["/tags/配置文件/index.html","5027d8323047a2681be1b5ea7f0f6954"]];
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
