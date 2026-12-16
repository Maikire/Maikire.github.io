/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/2023/01/01/Shoka/邮箱与头像绑定/index.html","7641134476822efeb6edee6f92a0eb7f"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/WallManger.png","eb9142fecb8bfb0fdb5adcabcad0ebc8"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/components.png","bcb5787d295c56fb04dbef440d7a4256"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/index.html","a187b7f046f520c7b5dafa3f9819bc7e"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/interface.gif","b39c66c21577b2fe05c6bfa5b2379deb"],["/2023/03/20/CSharp/CSharpBasics/CSharp基础笔记/index.html","1493068caa6c87a1486cd4d80be3aac3"],["/2023/03/20/DesignPatterns/设计模式/index.html","85e00c7d7a282efc4231c38a7ea7088e"],["/2023/03/21/CSharp/CSharpToolClass/JSON解析/index.html","02aafa0561e96a23894bc65baad746da"],["/2023/03/24/DesignPatterns/单例模式/index.html","ec28e6d67f98bf9af442ae7661ece754"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/AllUI.png","aa4c07c3cc9264982f7d9bea117000d4"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/Demo.gif","83d5e1fce7b9b15567bf5f0a8f01eeae"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartButton.png","d0a257058e2f8baf98be0f8dd29d039d"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartCanvas.png","2fd0b3b88e859bf9f0a349fc3dd83a15"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/UI.png","6ececa7e63a89c602f10e6627e9b595c"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/diagram.png","fef096c7776b43b064a80f6a4c31b8ab"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/index.html","9594ae5456cd09b91fd9f931c0ab5f4b"],["/2023/03/24/Unity/UnityToolClass/变换组件助手类/index.html","8c589d9f204216a62dabd969891cfc93"],["/2023/03/27/CSharp/CSharpToolClass/数组助手类/index.html","7b55fa3468d77ac83812f189eb845cd5"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo1.png","93573a14611e1c1ae5787012d2fda235"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo2.png","2c4e5fb274c00e177ea3dc18da0c40ea"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/index.html","39643f38094e2ed8c98011c064a67d7d"],["/2023/03/28/CSharp/CSharpBasics/事件（Event）/index.html","56c4c34b66ef173f7ac00c4ad9aea978"],["/2023/03/28/CSharp/CSharpBasics/反射（Reflection）/index.html","4017902cf27f7c91d9dd7ef723f394e3"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/index.html","c962c79e540337358f5a7b40e48232f5"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/03/28/CSharp/CSharpBasics/枚举器（Enumerator）/index.html","e590648a21ce6e3640031bd06807c7f0"],["/2023/03/28/Unity/UnityBasics/协同程序（Coroutine）/index.html","7efb6295fa7f22626b2216d328ffd4c6"],["/2023/04/13/Unity/UnityToolClass/对象池/index.html","bb986ff360b77f691ca79d6fdde82fb3"],["/2023/04/13/Unity/UnityToolClass/生成资源配置文件/index.html","ccd97bc2701a14bd69bf421a117b1312"],["/2023/04/13/Unity/UnityToolClass/资源管理器/index.html","1d92cfb066df71cffe708afb66ecc947"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/01.png","dcb68864d5c5f86c347207ffa7d2269c"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Animator.png","1100f576caebb2f8867c91655a81320e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/ClassDiagram.png","9001338875a1c5a32626fa7426bd5434"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_1.png","c104bb9d288af719a9fc67c4180d0096"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_2.png","ca33122ce93dcce1db7dd52ee39f6e1d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_3.png","b4ac04568ccc3e4254c9e6dfaacdeb76"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_4.png","97572bee2cd5bf33a26a0a9b93b9f4e0"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_0.png","3ac5f9c887f567e29dc0b4cd9ef66071"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_1.png","87a841e834594f2e817c7408bbfb5700"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Deployer.png","11d79f0ca1808d4f423bc355b16d2825"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Plan.png","043644706819306edfe01e4a04f2f07e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/SkillPrefab.png","81bcd7c6845daa6778daf05c1c3104a5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI.png","d7be31c5c9016542a41e7fd765cfcef5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI_1.png","72f96ebe3fee2aa83cc407606ee5535d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/index.html","eba46609446b7bfa2f78c3d000681db2"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/result.gif","0446b2c71265f224b49d966c7e89b358"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/Character.png","b4967729b201a2cc1a4ad6e1dc6fcf6b"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/index.html","d33298cc42957d20a06f1ca6fca0b1b3"],["/2023/05/26/Unity/UnityFramework/有限状态机/1.png","defd30935c868e84b0d657e2e3c244a8"],["/2023/05/26/Unity/UnityFramework/有限状态机/2.png","0c893d7af49183e0bcad0d92b4f9fbc5"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_0.png","c5b08b6accf3ea54b5bd3e035799931e"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_1.png","90bebf97e7408fcdb22e430c98889476"],["/2023/05/26/Unity/UnityFramework/有限状态机/config.png","d79f23afa181343dab276893e53ddefb"],["/2023/05/26/Unity/UnityFramework/有限状态机/demo.gif","7670a5e0c113934c685efd1f293ba025"],["/2023/05/26/Unity/UnityFramework/有限状态机/diagram.png","5a46ec7c3f9681c42abac478011719f0"],["/2023/05/26/Unity/UnityFramework/有限状态机/index.html","146e7d1221b29c8f64164dad3fbda12b"],["/2023/05/26/Unity/UnityToolClass/配置文件读取器/index.html","ea6ccffaf85452631a76eafdcd71b8b5"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/Diagram.png","87a9ca4fecaabba9d9004711f533616d"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/index.html","e5b6746be41a3c58ed183fbc8d76e33a"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Architecture.png","cbe6e3cba8adcf17d9f6771579dfcfde"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram.png","a089b8c3ea9e4ea6686dd1375bb4a086"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram_1.png","9948a4a8fb62bd76f2f2a143db383aa9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client.png","dee54b0d83ba2df4ea9ba27659e0d0a9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientLogIn.png","c684cd63f5152b62e8a2dcc7a1c8c10c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientSever.png","939c37b4c2f1a95ec9148ac2b746b5dd"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client_1.png","9539982c908f362e5fcb1706e739869f"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/GameManger.png","1d4fb949211eeb6ca3c2bbdfe38ede39"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/LogIn.png","5369c55cd53e4e70b2d8121fb2f73ad3"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Protocol.png","593686d32ec9439d2b882e313d10dd9c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever.png","26ec6d9b8d41e44de70428b5ed143333"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/SeverLogIn.png","9c7f82fedb9240e482ac639f12365655"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever_1.png","9634c0d4a2b3b46762c23ad2e23603f4"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test.png","b54d55862a890c2de37798a801f5d37c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test_1.png","407edc6a7b775a3d83d7438a9f92e78d"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/index.html","37d1a01334e0506477e5aadd7556c253"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/demo.gif","30c288e0d25ec3cbe9f7f9ffdd3fd670"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/index.html","7b831ae4ea51fbbdac56418c73ef6b5d"],["/2023/06/24/CSharp/CSharpBasics/异常处理（Exception）/index.html","657143d976c016e043a86b5bed303edf"],["/2023/06/24/CSharp/CSharpBasics/特性（Attribute）/index.html","1329a1383933f8bd661dcf6c18b6a5cb"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/Exception.png","696d2a42d10a0ae877b62f573d2345b8"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/index.html","7da32e4aa887b2436129a688cb3ed573"],["/2023/07/17/DesignPatterns/工厂方法模式/ClassDiagram.png","a090594ba44daa612bd6c8bf5dd51db6"],["/2023/07/17/DesignPatterns/工厂方法模式/index.html","a00a1a232b6a7a1e0b58339eb8e0f717"],["/2023/07/17/DesignPatterns/工厂模式/ClassDiagram.png","b5dc500c4eb62500b2bcfeb14c8c2f57"],["/2023/07/17/DesignPatterns/工厂模式/index.html","daf0120d99f279c6ace4b3517a13a042"],["/2023/07/18/DesignPatterns/代理模式/ClassDiagram.png","d3f98f5eb0ecd11512fda4090be25996"],["/2023/07/18/DesignPatterns/代理模式/index.html","e5f48ad92a1765bc22e7c30e0367b1d1"],["/2023/07/18/DesignPatterns/策略模式/ClassDiagram.png","4520a8224b6ed899da0d91d166e7fcaa"],["/2023/07/18/DesignPatterns/策略模式/index.html","0a0bb8bb4ec5c414949b13fa2961d019"],["/2023/07/18/DesignPatterns/装饰器模式/ClassDiagram.png","332a2abdb9291e995ddb07f76452ca6b"],["/2023/07/18/DesignPatterns/装饰器模式/index.html","c9a678809482bf67b588b87eddabb62a"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram1.png","b8fca12734643c7f8e8fdcab4db4d8f6"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram2.png","39a272fdc7e5573a92ca117363595c54"],["/2023/07/20/DesignPatterns/原型模式/index.html","87f3a633da951d71965efe046cf301af"],["/2023/07/21/DesignPatterns/外观模式/ClassDiagram.png","bf136bff03e838bfc850181065ea353c"],["/2023/07/21/DesignPatterns/外观模式/index.html","fd1c9e5c58c5a9994cf311354881e4d5"],["/2023/07/21/DesignPatterns/模板模式/ClassDiagram.png","46a081aff8abad116703c59cf11706e4"],["/2023/07/21/DesignPatterns/模板模式/index.html","d97b2052f4c4218f053a9576e8a84bad"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/2DSprite.png","983c8799f94b2d74787ba79b0971ecd4"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/CreateSpriteAtlas.png","e63c4671801c2c659b9df0859308363a"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Sprite.png","c504d7ae2417325869d4fb2d91521d2b"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlas.png","eb20a9740afc011afdac7435a3c5c896"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlasSet.png","3e490319c67ef4c9ba5755a9a94393d6"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Texture.png","aaac39cab16a7e81211cb7caf93a2d83"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/TurnOnBatching.png","2bffa5df1d16ed036485a9766e325e41"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/index.html","ebfdb2359750c24c6b9b451291410859"],["/2023/07/21/Unity/UnityBasics/meta文件/index.html","bbba7f5df153e1fe92d88fde84852688"],["/2023/07/22/DesignPatterns/建造者模式/ClassDiagram.png","cf795abc7b85de28bb02b5e40473f0b3"],["/2023/07/22/DesignPatterns/建造者模式/index.html","ed0f3185c7eb25a7216de0c60ca3fd0a"],["/2023/07/23/DesignPatterns/观察者模式/ClassDiagram.png","2ab4da1f175a097ef7b31d26109640ed"],["/2023/07/23/DesignPatterns/观察者模式/index.html","ad9ee240df73ea9249f70cfafae00e68"],["/2023/07/24/DesignPatterns/抽象工厂模式/ClassDiagram.png","92290d232481bb6ebd6b88006ebd7e6c"],["/2023/07/24/DesignPatterns/抽象工厂模式/index.html","61cced38f49581a0fabc5db9d7116edc"],["/2023/07/25/DesignPatterns/状态模式/ClassDiagram.png","e6803ec7aabf9450412b386c86ff0e9e"],["/2023/07/25/DesignPatterns/状态模式/index.html","ef5313af025ad002fd25a47f05e06c4f"],["/2023/07/26/DesignPatterns/适配器模式/ClassDiagram.png","583ba719433b7021543b7269c753367e"],["/2023/07/26/DesignPatterns/适配器模式/index.html","26358c1f1553394660055217e0025f51"],["/2023/07/27/DesignPatterns/备忘录模式/ClassDiagram.png","50592ac818e2b706cbde8bda79a410ea"],["/2023/07/27/DesignPatterns/备忘录模式/index.html","67c8606cef8064a1f2c386b1579ec964"],["/2023/07/28/DesignPatterns/组合模式/ClassDiagram.png","19a5675a5e725660986cb3249fbeb6e8"],["/2023/07/28/DesignPatterns/组合模式/index.html","37999f56d575a188c47980ded0a3e385"],["/2023/07/29/DesignPatterns/命令模式/ClassDiagram.png","61159b6ac777523568bdb5e99da8252d"],["/2023/07/29/DesignPatterns/命令模式/index.html","bf7483a894ef14c41ffc0d2f382e03f6"],["/2023/07/29/DesignPatterns/桥接模式/ClassDiagram.png","0a7d9aaa500e43b7fbfbbbfad445179c"],["/2023/07/29/DesignPatterns/桥接模式/index.html","12d0fd06692e994799f571607abfb2ee"],["/2023/07/29/DesignPatterns/迭代器模式/ClassDiagram.png","b2eaed8170b88ba5c21650dfa1be1431"],["/2023/07/29/DesignPatterns/迭代器模式/index.html","4384eebec10bcc4e0fd565e0a654a3a0"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/index.html","8183d80fdaf1d1293cf4b787a36f4ea6"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/FourHandshake.png","f937274e5b0e67c60832e7301d8ef861"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/ThreeHandshake.png","2bd8942232eb941915130f16cdca9179"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/UDPAndTCP.png","e2a29280526447d52f663ad20fcd40e8"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/index.html","e955df746c52830f3218c7f83ac11234"],["/2023/07/30/DesignPatterns/中介者模式/ClassDiagram.png","a4d25b77f76b818d1103d4efe52ac281"],["/2023/07/30/DesignPatterns/中介者模式/index.html","5e14400e04dc6c412e2d007ff26f459a"],["/2023/07/30/DesignPatterns/责任链模式/ClassDiagram.png","fe6cf0e02b814ce24a2ceb3b34eaee64"],["/2023/07/30/DesignPatterns/责任链模式/index.html","5c2c26a93d1c37cc7fc5448332e3e5e7"],["/2023/07/31/DesignPatterns/MVC模式/ClassDiagram.png","c5e977c76f76689248ab5b183e531ebd"],["/2023/07/31/DesignPatterns/MVC模式/index.html","0294f1fcd2af45bffebace1ebf2553ad"],["/2023/07/31/DesignPatterns/享元模式/ClassDiagram.png","4594f6a5e43424ba0e1b56fc7d67f9c9"],["/2023/07/31/DesignPatterns/享元模式/index.html","9c060befebdedde6f1e8605a0526e114"],["/2023/07/31/DesignPatterns/解释器模式/ClassDiagram.png","ecf7f588e0ffe6537396f97d8534670f"],["/2023/07/31/DesignPatterns/解释器模式/index.html","d0d072bbf9e2cbdaffeb4e0247946b88"],["/2023/07/31/DesignPatterns/访问者模式/ClassDiagram.png","710efb91081afd40106f07035796ba6b"],["/2023/07/31/DesignPatterns/访问者模式/index.html","27e0a8aadb703248a13c27ebc87c786f"],["/2023/08/02/ConfigurationFile/JSON/index.html","e8ba9df455aeeed7e6e7b63d8887de72"],["/2023/08/02/ConfigurationFile/YAML/index.html","f61a84842ef8792466bd6295ea3543c0"],["/2023/08/07/ConfigurationFile/XML/index.html","6253b41874d5c713e81ea466ff754629"],["/2023/08/14/Unity/UnityToolClass/Sqlite助手/index.html","6804e4c8b0f7f790d430a5d53f2a858d"],["/2023/08/14/Unity/UnityToolClass/路径助手/index.html","451bf6e56c69c4093ab873f02647174d"],["/2023/08/21/Unity/UnityToolClass/加载场景管理器/index.html","617a687aac0131f5dca21af856872002"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_1.png","7d346a0f9e4a26bce4bf5a85c0e7686e"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_10.png","d255ab7b0bed1fa0ea70bf7115d35186"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_11.png","aca91059e2b3c1723737446409e2782c"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_12.png","7b77a0ef9df8394e5a8fe696c7a27b65"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_13.png","768e584c40f1e579c1d66904a8266cfd"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_2.png","437f5ab67fe8c88506ea3322e7d2a35b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_3.png","52fdbc9d7da952352ed35959364977af"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_4.png","231fad4b2db021fc1581501a422eaa9b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_5.png","fc3d4897f693e95ee02b219f7e033faf"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_6.png","cc2a8406db63f3b13e4d4c3d1971d018"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_7.png","35d8346f38abd4c92611292fee319a56"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_8.png","157fbfb62dea1c39ccb74c49bbd30d97"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_9.png","87442d4255bcf3f4d697ba857b96a655"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/index.html","c33b3ad560f9dfd381d3294f7107d453"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_0.png","bf706d1b76f6746d342c208a6a40a621"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_1.png","1fde433ef6991c592a1d13c2048a7376"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_2.png","e6d1eff651021d0356f62a0a7fc25386"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_3.png","24b8af01496eb16163a89f2818472d51"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_4.png","582b3d2371da5be24ea6298967136ceb"],["/2023/12/03/Unity/UnityBasics/群落算法/demo.gif","1902bc6ed15f85e00a5d343fa09d11af"],["/2023/12/03/Unity/UnityBasics/群落算法/index.html","7fa71fb93b6b6db0d576e7d2e30cc060"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB.png","6a55c8fd10f7d27164f904fd094336b0"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB_1.png","c4a5972fff39f1e5613e6261615f7816"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/index.html","238cfee129358c4632131561f29afec8"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/Install.png","1322766984bba19010952dea15dadd98"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/NetworkManager.png","0ef18d6b9cdea2612e1e7b0f04795c14"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/UnityTransport.png","00361bc613110458c868182d9996ad06"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/demo.gif","38d242b3640e0a1df85ee5c8ea32cbd8"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/index.html","4dfa1bc6532bb7812a7f7292751815a4"],["/2024/09/01/Shoka/Shoka主题的数学公式/index.html","de4e07be30eedaefc827fe55d59554f9"],["/2024/10/01/ComputerBasics/操作系统/21153508.jpg","6ef415b94914ae3b0113208857273d19"],["/2024/10/01/ComputerBasics/操作系统/21153559.jpg","5baac56eacafb02be621d048b194d62f"],["/2024/10/01/ComputerBasics/操作系统/21153618.jpg","ef95035804e9171d8c2b4d1709450e8f"],["/2024/10/01/ComputerBasics/操作系统/21153955.jpg","1144adac7f8c94cdee6da0215ad92d4a"],["/2024/10/01/ComputerBasics/操作系统/21154820.jpg","14ead7bf8b373a817695461c2066c37a"],["/2024/10/01/ComputerBasics/操作系统/21155618.jpg","c2e8b18ebdd0e98f5ec005dea413e3d6"],["/2024/10/01/ComputerBasics/操作系统/21155951.jpg","e6e8fdd5149278370df2a5b5546e7aa1"],["/2024/10/01/ComputerBasics/操作系统/21161802.jpg","87ee19b888f158311fa2c87efc9c2fa9"],["/2024/10/01/ComputerBasics/操作系统/21162509.jpg","e14568c6332eaf0f2542bb91fd3463a9"],["/2024/10/01/ComputerBasics/操作系统/21163807.jpg","e631b3d87548dc91531813c92cc016b0"],["/2024/10/01/ComputerBasics/操作系统/21164812.jpg","627c81e59ce91a831f3d11ba9e37443a"],["/2024/10/01/ComputerBasics/操作系统/21165304.jpg","10da8cb5129a63579d9eab103feb64d5"],["/2024/10/01/ComputerBasics/操作系统/21181059.jpg","e0a6bc3a503989fe2a2c2c803057fd31"],["/2024/10/01/ComputerBasics/操作系统/21185753.jpg","3e367d8a0e6d3d89af45dc07e289c9df"],["/2024/10/01/ComputerBasics/操作系统/21193468.jpg","071b3e5267b4e188e752faae781298cf"],["/2024/10/01/ComputerBasics/操作系统/212328366.jpg","ea3a21fff5c3125ca61651326d769be2"],["/2024/10/01/ComputerBasics/操作系统/213081351.jpg","c89838967d70c204a3b7ab982660d1a3"],["/2024/10/01/ComputerBasics/操作系统/215522977.jpg","ea2ca3770518f038eefa4843286df859"],["/2024/10/01/ComputerBasics/操作系统/215522978.jpg","a8c41a1f4aae08e94f74167aa57c5f31"],["/2024/10/01/ComputerBasics/操作系统/21553429.jpg","12fd8bddf703ce81f875f31219c73f34"],["/2024/10/01/ComputerBasics/操作系统/217713731.jpg","fc6a0f344900d9a8d13c5562243bc6d7"],["/2024/10/01/ComputerBasics/操作系统/217731751.jpg","bd9e7c1429c4e5eff1416995b7b75be0"],["/2024/10/01/ComputerBasics/操作系统/217739518.jpg","fd5372514c73c821b2f62f4e72a667bf"],["/2024/10/01/ComputerBasics/操作系统/index.html","ecef283fd75eccbde73057d527ffc55a"],["/2024/10/01/ComputerBasics/数据结构/21143565.jpg","189329362ef24f3207c672649723422a"],["/2024/10/01/ComputerBasics/数据结构/21192521.jpg","cd809380c82f806186f4c91386413222"],["/2024/10/01/ComputerBasics/数据结构/21192522.jpg","f40350ab92c5d1500728995317f97112"],["/2024/10/01/ComputerBasics/数据结构/21192565.jpg","d92540ccc695436121e67baf8a79da95"],["/2024/10/01/ComputerBasics/数据结构/21292565.jpg","eeff08331ab1954886fcf72fce95829a"],["/2024/10/01/ComputerBasics/数据结构/index.html","4caecbbd84ffad080e92f487086a4180"],["/2025/01/10/RegularExpression/正则表达式/index.html","2428bf5c9e36d27f26c129b79d566746"],["/2025/01/20/Lua/Lua/Stack.png","206e1d92f046f24ffca051e54212f52f"],["/2025/01/20/Lua/Lua/index.html","9de3fc3c09a4ff081477fb7b57c1d898"],["/2025/02/12/Lua/Lua + CSharp/index.html","75717957ee90477fca2b10f22d2544ef"],["/2025/08/20/Unity/UnityFramework/行为树/ClassDiagram.png","0903ea1297092d38162ba2d8198ed03e"],["/2025/08/20/Unity/UnityFramework/行为树/component.png","31bf183eb61fbc43f122c79a1ed086e5"],["/2025/08/20/Unity/UnityFramework/行为树/demo.gif","81834f584b019bc46a0578e95f6d2c85"],["/2025/08/20/Unity/UnityFramework/行为树/index.html","bdaee4494e26060680b753976d770e6b"],["/2025/11/11/CPP/CPPBasics/CPP基础笔记/index.html","83c9349c9da50772a13badecda9929aa"],["/2026/02/20/ComputerGraphics/Physics-Based Rendering/基于物理的渲染/index.html","ebce0898e82f18e7467e4051036c0980"],["/2026/02/21/ComputerGraphics/Physics-Based Rendering/双向反射分布函数（BRDF）/index.html","6087d571fcb9655606ccbc52f3841f37"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/1.jpg","a4b46edc96c3134ad66ee6cc7b30d5e4"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/2.jpg","cc9b335484c3dfef43be777c3d82aadb"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/3.jpg","617f43aa73c15ed9a9d70d5f5752b232"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/index.html","98e6a8d8af2c96f8a4bcf02f9777c2c2"],["/2026/03/01/ComputerGraphics/Physics-Based Rendering/Kulla-Conty 多次散射补偿/index.html","bf51521935802f6fe288294fee7e33ec"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/1.jpg","5b5b0274aadafbd7854f2fed2b34ecd5"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/index.html","8471ea7df87328e1b508c19f63b1d356"],["/2026/07/06/ComputerGraphics/Games/Games101 笔记/index.html","9391d58fe4302357d11fadff38ff881d"],["/2026/07/07/ComputerGraphics/Games/Games101 作业/index.html","03f5108644122fb40e79210d34aa40cc"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/index.html","12a1e6e373b86da56d674080973e402e"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/machine.png","86daac4da0b1e49f620c73b5be2b60e1"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/test.png","79ceb2fcd2e969da36f63f705e0f4e3a"],["/2026/10/15/Unity/UnityFramework/存档框架/ApplyRestore.png","b9410f8df26437c80acbf963125847d4"],["/2026/10/15/Unity/UnityFramework/存档框架/ClassDiagram.png","9aa39299e885f38f11db3f9374ef2ee3"],["/2026/10/15/Unity/UnityFramework/存档框架/ModulePartitioning.png","f8387e9c9d63032a345ac1507cc78d49"],["/2026/10/15/Unity/UnityFramework/存档框架/SavingProcess.png","efb9273ace094e717330271b4ddeffaa"],["/2026/10/15/Unity/UnityFramework/存档框架/StateTransition.png","e99d244f3bf87a00905b784a7fadafb9"],["/2026/10/15/Unity/UnityFramework/存档框架/Web.png","33dc6a47d6fbfaaf039491908326e89b"],["/2026/10/15/Unity/UnityFramework/存档框架/index.html","19d24b4a2c9461d5774e088fe4959ebb"],["/404.html","149521cdb064742d2aba7e950190b7ca"],["/CSharp/cover.jpg","8b14a18669706db1ba7aabf6262122df"],["/ComputerGraphics/cover.jpg","c0c7944442654e509d2f38e63e5ba125"],["/DesignPatterns/cover.jpg","1267e16720b538e5858cde934272ac5c"],["/Unity/cover.jpg","a6977360a270f82fbe0d11b0f2702337"],["/about/index.html","90b04a84abd73b60258b6606ea5ba97f"],["/archives/2023/01/index.html","4fc146faf264ff1846dfda14c399b38b"],["/archives/2023/03/index.html","1ebf8eae3c8ed9be6da231e42b534b6d"],["/archives/2023/03/page/2/index.html","c4cd030ee6fd0e7c61694dcd1569ad27"],["/archives/2023/04/index.html","ded0bbd4ee351014b84513f27661e2f0"],["/archives/2023/05/index.html","9ca1f5cfe2b5de6d4c5f51818ecad806"],["/archives/2023/06/index.html","611a0f4f34f1af360a7b7d8077ea6003"],["/archives/2023/07/index.html","b456744ffa99c076a43b2e72ca54135c"],["/archives/2023/07/page/2/index.html","9ea8851679d861c11fba764de725c236"],["/archives/2023/07/page/3/index.html","fa187360b67251b079ad779ad61ccc67"],["/archives/2023/08/index.html","8c1892cbb71c7ab2acaa7037daedcee1"],["/archives/2023/12/index.html","244c0b4b38a63f0d6a6c1f8af16d2d8d"],["/archives/2023/index.html","918d0f20bbb8b878fb84658df73ce982"],["/archives/2023/page/2/index.html","7e3e65883b31cda75aa1a8927d976cac"],["/archives/2023/page/3/index.html","e866c1700bc0f0f6f8c1a44c26450246"],["/archives/2023/page/4/index.html","2a9a5e99060b04ed6f96033661955b95"],["/archives/2023/page/5/index.html","970c1b79b5995c8c1accf59485d40d41"],["/archives/2023/page/6/index.html","07ca7922eceed10bab9d078fe13a7007"],["/archives/2023/page/7/index.html","914624a212025354c5101cb7782bfe0e"],["/archives/2024/01/index.html","0abdf278cbba776425e24dde4bd5252b"],["/archives/2024/09/index.html","49acda40d08a97d3586b9df87545949e"],["/archives/2024/10/index.html","cb496edd471e0d79c01139874bce60e8"],["/archives/2024/index.html","a09ff4a669606dbd494aed2bc3c480f3"],["/archives/2025/01/index.html","2fbc9090cd71e857706a89141a46eed1"],["/archives/2025/02/index.html","96c1127da4bc6a3b94c90fef6ac611f7"],["/archives/2025/08/index.html","8e05d3778035f85da4a25f66f8589944"],["/archives/2025/11/index.html","6629b50b7f3f1d6bc1dada23ce34c68e"],["/archives/2025/index.html","be8a85ef96db60f56eed2c16364f9ec7"],["/archives/2026/02/index.html","cb7aabd223cc7e1bb54176dadb3797d6"],["/archives/2026/03/index.html","280872efbffe7f36114dfe93bfa14cad"],["/archives/2026/07/index.html","67dc338ad9272ee5a22cf7607b98b3ca"],["/archives/2026/08/index.html","02c8c516821afbc931dd9d61c802b10e"],["/archives/2026/10/index.html","a49359ab7bd5f85d8ef228b7405a1c03"],["/archives/2026/index.html","4948d7b8e8e19c9f410636fa6b881a9d"],["/archives/index.html","2d3082172b78a808d72c1ef92003f746"],["/categories/CPP/CPPBasics/index.html","9bf382fe07eef6eec7c5d97705c2f7a1"],["/categories/CPP/index.html","e4a1235d60526cb73dea23c27250068e"],["/categories/CSharp/CSharpBasics/index.html","f94dfde84f33097d890c72033c8d34e7"],["/categories/CSharp/CSharpToolClass/index.html","0063e274ad69877836c1b2868d08d14b"],["/categories/CSharp/index.html","22e9eb2e5ae72d784ed83bf6ac5be101"],["/categories/CSharp/page/2/index.html","961ae8f730df6effd5e236c875d2dc00"],["/categories/ComputerBasics/index.html","a1643eb651c70f20d88f5ff2d9f5391d"],["/categories/ComputerGraphics/Games/index.html","13eff903802f7e7354d7c707262f79e8"],["/categories/ComputerGraphics/Physics-Based-Rendering/index.html","39c254ae014c02b822b281dd7437a53a"],["/categories/ComputerGraphics/index.html","189737a7142d840768b0f6a2527aaebe"],["/categories/ConfigurationFile/index.html","6fc6fe32a2d14887f656e55e3ea93ac4"],["/categories/DesignPatterns/index.html","ae8772b46f6f549015e66365669264dc"],["/categories/DesignPatterns/page/2/index.html","58963a1507843799fa5edc1ae7cb0e6a"],["/categories/DesignPatterns/page/3/index.html","de06028b2eb1af72b8ab4ca5008859cc"],["/categories/Lua/index.html","8cfec99fb228b1a2270ecdf972481f38"],["/categories/RegularExpression/index.html","4d9aef468cf8d68bbbc6176645b4e12c"],["/categories/Shoka/index.html","e09a66f49095ca9172c773bb1e21504b"],["/categories/Unity/UnityBasics/index.html","22f2eaacd609c900c394a25a7d082640"],["/categories/Unity/UnityFramework/index.html","08bdd2c88b3df53a49d9560f5c638ecb"],["/categories/Unity/UnityGames/Unity2DGames/index.html","1998d11bef4161e4140fe9d24433b10a"],["/categories/Unity/UnityGames/index.html","89ababa9bde856c0bde2c16b412b858a"],["/categories/Unity/UnityRender/UnityShader/index.html","5a3acdc3ed195fb6fb7587de85b5fbd0"],["/categories/Unity/UnityRender/UnityShaderBasics/index.html","2bd6d68b35c272afa9c4f66df483d680"],["/categories/Unity/UnityRender/index.html","f4788a23328f2a80db50e7374b1dcba8"],["/categories/Unity/UnityToolClass/index.html","ddff1a0095a3996049f88c161f791970"],["/categories/Unity/UnityToolClass/page/2/index.html","5289e5a054b2f0a32c49ef337a805715"],["/categories/Unity/index.html","f089bcd44c6bf3b194adca5d3fbaa69f"],["/categories/Unity/page/2/index.html","49d8893d00cf1207a6ddd37ccfe748d9"],["/categories/Unity/page/3/index.html","860ec0b51998de253aa8ea32efcf0105"],["/categories/index.html","c2d8415a38e6dae3844cf1918002ba14"],["/css/app.css","31e2c5482e9a134bf08cb0c53688b95b"],["/css/comment.css","986b0de1d0f4b1d97ed59c82fb2259e6"],["/css/mermaid.css","72633d6954fc748b2e5d6230036db1c4"],["/friends/index.html","2a41cfd92e85eee5c6d1a32fa4f06758"],["/games/index.html","1e73e0c0834f1a4ccfb7c9eb480c5c64"],["/images/404.png","52d6ca721e50bf3fd2f09e0d2ebe6f6c"],["/images/algolia_logo.svg","fd40b88ac5370a5353a50b8175c1f367"],["/images/alipay.png","450fb18bd4e8041c49ced8f9c6a27fbf"],["/images/apple-touch-icon.png","c7e8e0062b8300b2134e6ae905db522b"],["/images/avatar.jpg","963522a511427c8366e6f29bc2b36ebd"],["/images/logo.svg","9fa6ef06ed8e8abf09a6197688bef461"],["/images/paypal.png","3652ad75520a9765da95f1408c4d3981"],["/images/play_disc.png","13a96370213881a22cfaa05bcaf1953c"],["/images/play_needle.png","ed199c599562491c1c27de4a8f3daa6f"],["/images/search.png","e576cdbf6d4df3f4587202d4795e0887"],["/images/wechatpay.png","a0cea8dd56607e6f4b5b5330a1669960"],["/index.html","130d7a6265badfa4cea456af1db2520a"],["/js/app.js","a113d4a0fcf522e31e0484a0c7a0708c"],["/page/2/index.html","973ded056b5daf3593a7e49008cff8ef"],["/page/3/index.html","cb135d978f53ce02154245ca47efdcc2"],["/page/4/index.html","d01e95fe3d7f2326f7eb9f0854fcb6d8"],["/page/5/index.html","11144e560547bd7287cd98e36b0f1ed5"],["/page/6/index.html","0774c98690ba14f538b164639dc90c29"],["/page/7/index.html","0ee525add27bb23e5df9957b23e7680a"],["/page/8/index.html","442be9c388aa2816adb34107733dd07e"],["/page/9/index.html","08b2c3b8ff37dab09d81b046fa360c3f"],["/sw-register.js","df96f5903b4ac3f98e630f6487491881"],["/tags/2DGames/index.html","cd7f72f43234e98c07daeaa8064c271c"],["/tags/CPP/index.html","3a44e145aa67636332aeb46d5fabd769"],["/tags/CSharp/index.html","5978e720fd28746969f0d2128e0f7947"],["/tags/CSharp/page/2/index.html","f1b972ad0b76bda765481c011eb16b67"],["/tags/ComputerGraphics/index.html","61da6c20cf85a51dd7820af67d0eabf9"],["/tags/ConfigurationFile/index.html","33e5de638534c56bda820a22503d7da6"],["/tags/DesignPatterns/index.html","191fd1e3a70caa1e39149047fbb70dfb"],["/tags/DesignPatterns/page/2/index.html","dc47868b4ed9e5538bd2fbcc03fe19ae"],["/tags/DesignPatterns/page/3/index.html","a8e359fdee8d60f56e642282bc824494"],["/tags/Games101/index.html","e76058e2a34d6569b0846311512018eb"],["/tags/Lua/index.html","0656e06344857ff83f7d2882bb1fdfeb"],["/tags/Physics-Based-Rendering/index.html","0d0adcfffc635f843e69b5ad3814d394"],["/tags/Shoka/index.html","26dece46a394e10b037b76c4ebfc1478"],["/tags/Unity/index.html","9fad32a5528e710a43462c77a4722ea1"],["/tags/Unity/page/2/index.html","1d8d55535ac0b700284ac24317f5411d"],["/tags/Unity/page/3/index.html","009b5bcc5dad257abb1f2378edbe6749"],["/tags/UnityShader/index.html","e1a11899dfa1daccf2e874b31d3d4ee6"],["/tags/UnityUI/index.html","17456ed96f4d8cd675e082a5e0004aa4"],["/tags/index.html","a452d1fd90357322cf2a5d325c723ce0"],["/tags/操作系统/index.html","7df588172e9c0ff3e306e3aee3845420"],["/tags/数据结构/index.html","0e80cabb09cdebfa11605b2bf37d7673"],["/tags/正则表达式/index.html","45c0e861062bd84cb11b6bb3e74eda64"],["/tags/配置文件/index.html","db919f8a6d3981687cac8d9bb85d1711"]];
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
