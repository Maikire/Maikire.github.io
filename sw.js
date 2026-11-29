/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/2023/01/01/Shoka/邮箱与头像绑定/index.html","c4c4ccb7d062e3212a818402887ddab3"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/WallManger.png","eb9142fecb8bfb0fdb5adcabcad0ebc8"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/components.png","bcb5787d295c56fb04dbef440d7a4256"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/index.html","f397bf382808651ac210d2ba54bd7246"],["/2023/01/12/Unity/UnityGames/Unity2DGames/制作2D小游戏01——飞行挑战/interface.gif","b39c66c21577b2fe05c6bfa5b2379deb"],["/2023/03/20/CSharp/CSharpBasics/CSharp基础笔记/index.html","8df73591f15e295630dad29d877775ae"],["/2023/03/20/DesignPatterns/设计模式/index.html","7e7d32304b03137cc08b9760234ea086"],["/2023/03/21/CSharp/CSharpToolClass/JSON解析/index.html","05ebc6ed2a4ba9dfccda7ef76e53ac1c"],["/2023/03/24/DesignPatterns/单例模式/index.html","68cbe5885f4f161486eb4a8a2fa0b9d6"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/AllUI.png","aa4c07c3cc9264982f7d9bea117000d4"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/Demo.gif","83d5e1fce7b9b15567bf5f0a8f01eeae"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartButton.png","d0a257058e2f8baf98be0f8dd29d039d"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/StartCanvas.png","2fd0b3b88e859bf9f0a349fc3dd83a15"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/UI.png","6ececa7e63a89c602f10e6627e9b595c"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/diagram.png","fef096c7776b43b064a80f6a4c31b8ab"],["/2023/03/24/Unity/UnityFramework/一个简单的UnityUI框架/index.html","2cc1f33699dfb4fc8e5e1a9655d71629"],["/2023/03/24/Unity/UnityToolClass/变换组件助手类/index.html","0bc2105ffff9934636f0a9ee576d182a"],["/2023/03/27/CSharp/CSharpToolClass/数组助手类/index.html","baf1e7c9be40bc9923022d7856e2f9e5"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo1.png","93573a14611e1c1ae5787012d2fda235"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/Demo2.png","2c4e5fb274c00e177ea3dc18da0c40ea"],["/2023/03/27/Unity/UnityToolClass/动画事件行为类/index.html","66eec8ce8bc2cbd01d15e57ba864afaf"],["/2023/03/28/CSharp/CSharpBasics/事件（Event）/index.html","062e0168b8fe91672248b1de67f4ceac"],["/2023/03/28/CSharp/CSharpBasics/反射（Reflection）/index.html","83482d8d9879b9991f04a42b2b409dac"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/index.html","8cead1cc3c9ebbd1fa28c7300a07d795"],["/2023/03/28/CSharp/CSharpBasics/委托（Delegate）/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/03/28/CSharp/CSharpBasics/枚举器（Enumerator）/index.html","f3ad3b0e4a3ea1a50f83b049034066e1"],["/2023/03/28/Unity/UnityBasics/协同程序（Coroutine）/index.html","e43d7a1d5d60e2222c5548e5f9427c41"],["/2023/04/13/Unity/UnityToolClass/对象池/index.html","af56f8c38e0009fec973ca5a5b7fe6fa"],["/2023/04/13/Unity/UnityToolClass/生成资源配置文件/index.html","5bb77cf49ce730063409181689bec726"],["/2023/04/13/Unity/UnityToolClass/资源管理器/index.html","5bdd702f4f1687fc24b67312c7cde5d5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/01.png","dcb68864d5c5f86c347207ffa7d2269c"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Animator.png","1100f576caebb2f8867c91655a81320e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/ClassDiagram.png","9001338875a1c5a32626fa7426bd5434"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_1.png","c104bb9d288af719a9fc67c4180d0096"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_2.png","ca33122ce93dcce1db7dd52ee39f6e1d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_3.png","b4ac04568ccc3e4254c9e6dfaacdeb76"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Components_4.png","97572bee2cd5bf33a26a0a9b93b9f4e0"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_0.png","3ac5f9c887f567e29dc0b4cd9ef66071"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Config_1.png","87a841e834594f2e817c7408bbfb5700"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Deployer.png","11d79f0ca1808d4f423bc355b16d2825"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/Plan.png","043644706819306edfe01e4a04f2f07e"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/SkillPrefab.png","81bcd7c6845daa6778daf05c1c3104a5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI.png","d7be31c5c9016542a41e7fd765cfcef5"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/UI_1.png","72f96ebe3fee2aa83cc407606ee5535d"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/index.html","4c4ddefe5b522d9c185b52d19051ac33"],["/2023/05/05/Unity/UnityFramework/一个简单的ARPG技能框架/result.gif","0446b2c71265f224b49d966c7e89b358"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/Character.png","b4967729b201a2cc1a4ad6e1dc6fcf6b"],["/2023/05/20/Unity/UnityFramework/一个简单的ARPG角色框架/index.html","f4bc57096bad3069389a9c9c48b1daa3"],["/2023/05/26/Unity/UnityFramework/有限状态机/1.png","defd30935c868e84b0d657e2e3c244a8"],["/2023/05/26/Unity/UnityFramework/有限状态机/2.png","0c893d7af49183e0bcad0d92b4f9fbc5"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_0.png","c5b08b6accf3ea54b5bd3e035799931e"],["/2023/05/26/Unity/UnityFramework/有限状态机/component_1.png","90bebf97e7408fcdb22e430c98889476"],["/2023/05/26/Unity/UnityFramework/有限状态机/config.png","d79f23afa181343dab276893e53ddefb"],["/2023/05/26/Unity/UnityFramework/有限状态机/demo.gif","7670a5e0c113934c685efd1f293ba025"],["/2023/05/26/Unity/UnityFramework/有限状态机/diagram.png","5a46ec7c3f9681c42abac478011719f0"],["/2023/05/26/Unity/UnityFramework/有限状态机/index.html","a31711c2b54d4bf7c44ebdf728ca1735"],["/2023/05/26/Unity/UnityToolClass/配置文件读取器/index.html","4456f1f034052c223ea2d70290a22400"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/Diagram.png","87a9ca4fecaabba9d9004711f533616d"],["/2023/06/12/Unity/UnityToolClass/线程交叉访问助手/index.html","a2698b0cd35d1fc4fe8b492a40a656d1"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Architecture.png","cbe6e3cba8adcf17d9f6771579dfcfde"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram.png","a089b8c3ea9e4ea6686dd1375bb4a086"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClassDiagram_1.png","9948a4a8fb62bd76f2f2a143db383aa9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client.png","dee54b0d83ba2df4ea9ba27659e0d0a9"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientLogIn.png","c684cd63f5152b62e8a2dcc7a1c8c10c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/ClientSever.png","939c37b4c2f1a95ec9148ac2b746b5dd"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Client_1.png","9539982c908f362e5fcb1706e739869f"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/GameManger.png","1d4fb949211eeb6ca3c2bbdfe38ede39"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/LogIn.png","5369c55cd53e4e70b2d8121fb2f73ad3"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Protocol.png","593686d32ec9439d2b882e313d10dd9c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever.png","26ec6d9b8d41e44de70428b5ed143333"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/SeverLogIn.png","9c7f82fedb9240e482ac639f12365655"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Sever_1.png","9634c0d4a2b3b46762c23ad2e23603f4"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test.png","b54d55862a890c2de37798a801f5d37c"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/Test_1.png","407edc6a7b775a3d83d7438a9f92e78d"],["/2023/06/13/Unity/UnityGames/Unity2DGames/制作一个简单的网络聊天室/index.html","ce7c860f11144fbeb7971602c7d5f0d9"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/demo.gif","30c288e0d25ec3cbe9f7f9ffdd3fd670"],["/2023/06/16/Unity/UnityBasics/UnityUI淡入淡出/index.html","55119c9baf1655e86acbc7ed02471b0e"],["/2023/06/24/CSharp/CSharpBasics/异常处理（Exception）/index.html","4e582cc237eb8c026a7571b8452a695d"],["/2023/06/24/CSharp/CSharpBasics/特性（Attribute）/index.html","4cad929a82a841d549e7c90a6aa449bd"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/Exception.png","696d2a42d10a0ae877b62f573d2345b8"],["/2023/06/25/Unity/UnityBasics/Unity异常处理/index.html","1bd0636cb6270f7a40949ce6012569b1"],["/2023/07/17/DesignPatterns/工厂方法模式/ClassDiagram.png","a090594ba44daa612bd6c8bf5dd51db6"],["/2023/07/17/DesignPatterns/工厂方法模式/index.html","19ef9a0cbaa562738eb3b3340833505b"],["/2023/07/17/DesignPatterns/工厂模式/ClassDiagram.png","b5dc500c4eb62500b2bcfeb14c8c2f57"],["/2023/07/17/DesignPatterns/工厂模式/index.html","527fb012c36e44a6b228ccaff13ac65d"],["/2023/07/18/DesignPatterns/代理模式/ClassDiagram.png","d3f98f5eb0ecd11512fda4090be25996"],["/2023/07/18/DesignPatterns/代理模式/index.html","629a7c2dc68c860083fb17529817d9e8"],["/2023/07/18/DesignPatterns/策略模式/ClassDiagram.png","4520a8224b6ed899da0d91d166e7fcaa"],["/2023/07/18/DesignPatterns/策略模式/index.html","4d35d596bca7a2fee282aa9e0401e1ea"],["/2023/07/18/DesignPatterns/装饰器模式/ClassDiagram.png","332a2abdb9291e995ddb07f76452ca6b"],["/2023/07/18/DesignPatterns/装饰器模式/index.html","f2f568885ca39b0e810e06706d0aac12"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram1.png","b8fca12734643c7f8e8fdcab4db4d8f6"],["/2023/07/20/DesignPatterns/原型模式/ClassDiagram2.png","39a272fdc7e5573a92ca117363595c54"],["/2023/07/20/DesignPatterns/原型模式/index.html","44f49da5b7d1a585ed514779f8ee1272"],["/2023/07/21/DesignPatterns/外观模式/ClassDiagram.png","bf136bff03e838bfc850181065ea353c"],["/2023/07/21/DesignPatterns/外观模式/index.html","b466e4bf4edcce0e535274f852f04af3"],["/2023/07/21/DesignPatterns/模板模式/ClassDiagram.png","46a081aff8abad116703c59cf11706e4"],["/2023/07/21/DesignPatterns/模板模式/index.html","ed887a4db5f6344196d6f8affa9a589d"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/2DSprite.png","983c8799f94b2d74787ba79b0971ecd4"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/CreateSpriteAtlas.png","e63c4671801c2c659b9df0859308363a"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Sprite.png","c504d7ae2417325869d4fb2d91521d2b"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlas.png","eb20a9740afc011afdac7435a3c5c896"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/SpriteAtlasSet.png","3e490319c67ef4c9ba5755a9a94393d6"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/Texture.png","aaac39cab16a7e81211cb7caf93a2d83"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/TurnOnBatching.png","2bffa5df1d16ed036485a9766e325e41"],["/2023/07/21/Unity/UnityBasics/Unity性能优化/index.html","d64d67fb44b6af2fec65eaab28a8ab73"],["/2023/07/21/Unity/UnityBasics/meta文件/index.html","e19b9ae1e3677061bdb15acc99b94f77"],["/2023/07/22/DesignPatterns/建造者模式/ClassDiagram.png","cf795abc7b85de28bb02b5e40473f0b3"],["/2023/07/22/DesignPatterns/建造者模式/index.html","169f28a4096bde6de6352024d9f3d571"],["/2023/07/23/DesignPatterns/观察者模式/ClassDiagram.png","2ab4da1f175a097ef7b31d26109640ed"],["/2023/07/23/DesignPatterns/观察者模式/index.html","55ba1967289745d5556ab60569cf3017"],["/2023/07/24/DesignPatterns/抽象工厂模式/ClassDiagram.png","92290d232481bb6ebd6b88006ebd7e6c"],["/2023/07/24/DesignPatterns/抽象工厂模式/index.html","defc8ea9ea931cf9a2ad45e3c238d541"],["/2023/07/25/DesignPatterns/状态模式/ClassDiagram.png","e6803ec7aabf9450412b386c86ff0e9e"],["/2023/07/25/DesignPatterns/状态模式/index.html","00d85e56aab59bfcb9890ff12bf70bc6"],["/2023/07/26/DesignPatterns/适配器模式/ClassDiagram.png","583ba719433b7021543b7269c753367e"],["/2023/07/26/DesignPatterns/适配器模式/index.html","aadf2c8b75ae6919031ac715850da423"],["/2023/07/27/DesignPatterns/备忘录模式/ClassDiagram.png","50592ac818e2b706cbde8bda79a410ea"],["/2023/07/27/DesignPatterns/备忘录模式/index.html","4d35e5f7fcee258db7835411f3a4af66"],["/2023/07/28/DesignPatterns/组合模式/ClassDiagram.png","19a5675a5e725660986cb3249fbeb6e8"],["/2023/07/28/DesignPatterns/组合模式/index.html","eb57c8e446c8b4992599cf09c9c34ab7"],["/2023/07/29/DesignPatterns/命令模式/ClassDiagram.png","61159b6ac777523568bdb5e99da8252d"],["/2023/07/29/DesignPatterns/命令模式/index.html","f8270f475bd2ca8e7fda817944234189"],["/2023/07/29/DesignPatterns/桥接模式/ClassDiagram.png","0a7d9aaa500e43b7fbfbbbfad445179c"],["/2023/07/29/DesignPatterns/桥接模式/index.html","3fcf005cce158fb34acd45350d98946e"],["/2023/07/29/DesignPatterns/迭代器模式/ClassDiagram.png","b2eaed8170b88ba5c21650dfa1be1431"],["/2023/07/29/DesignPatterns/迭代器模式/index.html","c56a70e5570eebfe21de41e13408fa7e"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/index.html","c2b08f9a1bae9df270bd81cd6a16881d"],["/2023/07/30/CSharp/CSharpBasics/CSharp多线程/synchronous-and-asynchronous.png","20c130366f55d0034cd6e05856a33b1c"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/FourHandshake.png","f937274e5b0e67c60832e7301d8ef861"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/ThreeHandshake.png","2bd8942232eb941915130f16cdca9179"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/UDPAndTCP.png","e2a29280526447d52f663ad20fcd40e8"],["/2023/07/30/CSharp/CSharpBasics/CSharp网络编程/index.html","b346759133c9eb71c6f5bc48b7cf932a"],["/2023/07/30/DesignPatterns/中介者模式/ClassDiagram.png","a4d25b77f76b818d1103d4efe52ac281"],["/2023/07/30/DesignPatterns/中介者模式/index.html","d74c7ae81cde6f9921e5f7e8ab292d7e"],["/2023/07/30/DesignPatterns/责任链模式/ClassDiagram.png","fe6cf0e02b814ce24a2ceb3b34eaee64"],["/2023/07/30/DesignPatterns/责任链模式/index.html","2eb1d419caea6c7387e4f0265ae4dfff"],["/2023/07/31/DesignPatterns/MVC模式/ClassDiagram.png","c5e977c76f76689248ab5b183e531ebd"],["/2023/07/31/DesignPatterns/MVC模式/index.html","c2d75853e2979bc2c6abc15823903996"],["/2023/07/31/DesignPatterns/享元模式/ClassDiagram.png","4594f6a5e43424ba0e1b56fc7d67f9c9"],["/2023/07/31/DesignPatterns/享元模式/index.html","9d23086b16e484a60a057192f40c35bc"],["/2023/07/31/DesignPatterns/解释器模式/ClassDiagram.png","ecf7f588e0ffe6537396f97d8534670f"],["/2023/07/31/DesignPatterns/解释器模式/index.html","0c194d89f02b1040746519de6976a2c8"],["/2023/07/31/DesignPatterns/访问者模式/ClassDiagram.png","710efb91081afd40106f07035796ba6b"],["/2023/07/31/DesignPatterns/访问者模式/index.html","612836a6276f545bb3d0141c1aa59b12"],["/2023/08/02/ConfigurationFile/JSON/index.html","331533b3c2b6871c3164102bd9b37984"],["/2023/08/02/ConfigurationFile/YAML/index.html","6d684e74eb61e92754676651167448c2"],["/2023/08/07/ConfigurationFile/XML/index.html","db25bc0fa0b8a648bb470fcddd701837"],["/2023/08/14/Unity/UnityToolClass/Sqlite助手/index.html","7c4770393fc064223138e08118ceb6c2"],["/2023/08/14/Unity/UnityToolClass/路径助手/index.html","b9ad75927ffcfa9ba0a60dca7eec5018"],["/2023/08/21/Unity/UnityToolClass/加载场景管理器/index.html","0c8da3a15258a5bb4f96ae52dd1af8f0"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_1.png","7d346a0f9e4a26bce4bf5a85c0e7686e"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_10.png","d255ab7b0bed1fa0ea70bf7115d35186"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_11.png","aca91059e2b3c1723737446409e2782c"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_12.png","7b77a0ef9df8394e5a8fe696c7a27b65"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_13.png","768e584c40f1e579c1d66904a8266cfd"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_2.png","437f5ab67fe8c88506ea3322e7d2a35b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_3.png","52fdbc9d7da952352ed35959364977af"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_4.png","231fad4b2db021fc1581501a422eaa9b"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_5.png","fc3d4897f693e95ee02b219f7e033faf"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_6.png","cc2a8406db63f3b13e4d4c3d1971d018"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_7.png","35d8346f38abd4c92611292fee319a56"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_8.png","157fbfb62dea1c39ccb74c49bbd30d97"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/Pipeline_9.png","87442d4255bcf3f4d697ba857b96a655"],["/2023/12/01/Unity/UnityRender/UnityShaderBasics/渲染管线/index.html","b97a9baf6cb295070056bfcb0d2a9f1a"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_0.png","bf706d1b76f6746d342c208a6a40a621"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_1.png","1fde433ef6991c592a1d13c2048a7376"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_2.png","e6d1eff651021d0356f62a0a7fc25386"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_3.png","24b8af01496eb16163a89f2818472d51"],["/2023/12/03/Unity/UnityBasics/群落算法/Boid_4.png","582b3d2371da5be24ea6298967136ceb"],["/2023/12/03/Unity/UnityBasics/群落算法/demo.gif","1902bc6ed15f85e00a5d343fa09d11af"],["/2023/12/03/Unity/UnityBasics/群落算法/index.html","52765b102408e25f22b72f5be6ac6318"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB.png","6a55c8fd10f7d27164f904fd094336b0"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/AB_1.png","c4a5972fff39f1e5613e6261615f7816"],["/2024/01/13/Unity/UnityToolClass/AssetBundle创建与加载工具/index.html","158478ca73f14d2387be4dbde5aedcfd"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/Install.png","1322766984bba19010952dea15dadd98"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/NetworkManager.png","0ef18d6b9cdea2612e1e7b0f04795c14"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/UnityTransport.png","00361bc613110458c868182d9996ad06"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/demo.gif","38d242b3640e0a1df85ee5c8ea32cbd8"],["/2024/01/18/Unity/UnityBasics/Unity多人联机基础（Netcode）/index.html","1133a0524dd34200cc7f3eb61e8093df"],["/2024/09/01/Shoka/Shoka主题的数学公式/index.html","c250efe0bfb7f04ce398fd7c79ce4b32"],["/2024/10/01/ComputerBasics/操作系统/21153508.jpg","6ef415b94914ae3b0113208857273d19"],["/2024/10/01/ComputerBasics/操作系统/21153559.jpg","5baac56eacafb02be621d048b194d62f"],["/2024/10/01/ComputerBasics/操作系统/21153618.jpg","ef95035804e9171d8c2b4d1709450e8f"],["/2024/10/01/ComputerBasics/操作系统/21153955.jpg","1144adac7f8c94cdee6da0215ad92d4a"],["/2024/10/01/ComputerBasics/操作系统/21154820.jpg","14ead7bf8b373a817695461c2066c37a"],["/2024/10/01/ComputerBasics/操作系统/21155618.jpg","c2e8b18ebdd0e98f5ec005dea413e3d6"],["/2024/10/01/ComputerBasics/操作系统/21155951.jpg","e6e8fdd5149278370df2a5b5546e7aa1"],["/2024/10/01/ComputerBasics/操作系统/21161802.jpg","87ee19b888f158311fa2c87efc9c2fa9"],["/2024/10/01/ComputerBasics/操作系统/21162509.jpg","e14568c6332eaf0f2542bb91fd3463a9"],["/2024/10/01/ComputerBasics/操作系统/21163807.jpg","e631b3d87548dc91531813c92cc016b0"],["/2024/10/01/ComputerBasics/操作系统/21164812.jpg","627c81e59ce91a831f3d11ba9e37443a"],["/2024/10/01/ComputerBasics/操作系统/21165304.jpg","10da8cb5129a63579d9eab103feb64d5"],["/2024/10/01/ComputerBasics/操作系统/21181059.jpg","e0a6bc3a503989fe2a2c2c803057fd31"],["/2024/10/01/ComputerBasics/操作系统/21185753.jpg","3e367d8a0e6d3d89af45dc07e289c9df"],["/2024/10/01/ComputerBasics/操作系统/21193468.jpg","071b3e5267b4e188e752faae781298cf"],["/2024/10/01/ComputerBasics/操作系统/212328366.jpg","ea3a21fff5c3125ca61651326d769be2"],["/2024/10/01/ComputerBasics/操作系统/213081351.jpg","c89838967d70c204a3b7ab982660d1a3"],["/2024/10/01/ComputerBasics/操作系统/215522977.jpg","ea2ca3770518f038eefa4843286df859"],["/2024/10/01/ComputerBasics/操作系统/215522978.jpg","a8c41a1f4aae08e94f74167aa57c5f31"],["/2024/10/01/ComputerBasics/操作系统/21553429.jpg","12fd8bddf703ce81f875f31219c73f34"],["/2024/10/01/ComputerBasics/操作系统/217713731.jpg","fc6a0f344900d9a8d13c5562243bc6d7"],["/2024/10/01/ComputerBasics/操作系统/217731751.jpg","bd9e7c1429c4e5eff1416995b7b75be0"],["/2024/10/01/ComputerBasics/操作系统/217739518.jpg","fd5372514c73c821b2f62f4e72a667bf"],["/2024/10/01/ComputerBasics/操作系统/index.html","56d4c12ca74b91302dc6a452493d734a"],["/2024/10/01/ComputerBasics/数据结构/21143565.jpg","189329362ef24f3207c672649723422a"],["/2024/10/01/ComputerBasics/数据结构/21192521.jpg","cd809380c82f806186f4c91386413222"],["/2024/10/01/ComputerBasics/数据结构/21192522.jpg","f40350ab92c5d1500728995317f97112"],["/2024/10/01/ComputerBasics/数据结构/21192565.jpg","d92540ccc695436121e67baf8a79da95"],["/2024/10/01/ComputerBasics/数据结构/21292565.jpg","eeff08331ab1954886fcf72fce95829a"],["/2024/10/01/ComputerBasics/数据结构/index.html","441e828ed537877298b8cb8feb8bc5d6"],["/2025/01/10/RegularExpression/正则表达式/index.html","da36397a51a9dbc4f0257e56b2457d5d"],["/2025/01/20/Lua/Lua/Stack.png","206e1d92f046f24ffca051e54212f52f"],["/2025/01/20/Lua/Lua/index.html","f044ef23013737f4b249aa146ef253f0"],["/2025/02/12/Lua/Lua + CSharp/index.html","62cca108a89485cda8b0ef1ac176a738"],["/2025/08/20/Unity/UnityFramework/行为树/ClassDiagram.png","0903ea1297092d38162ba2d8198ed03e"],["/2025/08/20/Unity/UnityFramework/行为树/component.png","31bf183eb61fbc43f122c79a1ed086e5"],["/2025/08/20/Unity/UnityFramework/行为树/demo.gif","81834f584b019bc46a0578e95f6d2c85"],["/2025/08/20/Unity/UnityFramework/行为树/index.html","682f3a1978a628cdc60941ddb424bc0f"],["/2025/11/11/CPP/CPPBasics/CPP基础笔记/index.html","6ebc589083e7185ea0c2052b75ff5780"],["/2026/02/20/ComputerGraphics/Physics-Based Rendering/基于物理的渲染/index.html","ea6be48ad537d8be0dc776ca340a2e42"],["/2026/02/21/ComputerGraphics/Physics-Based Rendering/双向反射分布函数（BRDF）/index.html","e6eeb9df366420af763f68fc63a26621"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/1.jpg","a4b46edc96c3134ad66ee6cc7b30d5e4"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/2.jpg","cc9b335484c3dfef43be777c3d82aadb"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/3.jpg","617f43aa73c15ed9a9d70d5f5752b232"],["/2026/02/26/Unity/UnityRender/UnityShaderBasics/Unity URP BRDF shader/index.html","c2e22e272384c631fb76faac12ba3255"],["/2026/03/01/ComputerGraphics/Physics-Based Rendering/Kulla-Conty 多次散射补偿/index.html","cd53470e69cd664add778728693697e0"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/1.jpg","5b5b0274aadafbd7854f2fed2b34ecd5"],["/2026/03/09/Unity/UnityRender/UnityShader/黑板效果/index.html","b7fa25dc70b9494f021d37f74b7557b3"],["/2026/07/06/ComputerGraphics/Games/Games101 笔记/index.html","2bcca41109080d3da0243682baae029e"],["/2026/07/07/ComputerGraphics/Games/Games101 作业/index.html","192a9de2c409c43a158dbd02dcdc6a87"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/index.html","8d0a552bc64ba7ce0502b70ed4de496f"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/machine.png","86daac4da0b1e49f620c73b5be2b60e1"],["/2026/08/20/Unity/UnityToolClass/动画事件通知/test.png","79ceb2fcd2e969da36f63f705e0f4e3a"],["/2026/10/15/Unity/UnityFramework/存档框架/ApplyRestore.png","b9410f8df26437c80acbf963125847d4"],["/2026/10/15/Unity/UnityFramework/存档框架/ClassDiagram.png","9aa39299e885f38f11db3f9374ef2ee3"],["/2026/10/15/Unity/UnityFramework/存档框架/ModulePartitioning.png","f8387e9c9d63032a345ac1507cc78d49"],["/2026/10/15/Unity/UnityFramework/存档框架/SavingProcess.png","efb9273ace094e717330271b4ddeffaa"],["/2026/10/15/Unity/UnityFramework/存档框架/StateTransition.png","e99d244f3bf87a00905b784a7fadafb9"],["/2026/10/15/Unity/UnityFramework/存档框架/Web.png","33dc6a47d6fbfaaf039491908326e89b"],["/2026/10/15/Unity/UnityFramework/存档框架/index.html","fcddbad650459ef7ce77f793f1883194"],["/404.html","5e9c9094e97fb78186b95bc4316b9782"],["/CSharp/cover.jpg","8b14a18669706db1ba7aabf6262122df"],["/ComputerGraphics/cover.jpg","c0c7944442654e509d2f38e63e5ba125"],["/DesignPatterns/cover.jpg","1267e16720b538e5858cde934272ac5c"],["/Unity/cover.jpg","a6977360a270f82fbe0d11b0f2702337"],["/about/index.html","4024e4e7d8852d0d2450f6d96d8b6272"],["/archives/2023/01/index.html","5c1b99c0b61b3d56beabf6aadc0817e1"],["/archives/2023/03/index.html","1e66d941f6ce5b214913c5c05165dc7b"],["/archives/2023/03/page/2/index.html","3af335fcf382de6ebb75fa26992eda5b"],["/archives/2023/04/index.html","9338756872af1e61822c7e244bb4a478"],["/archives/2023/05/index.html","942855ff354774c2d0b205a61f563115"],["/archives/2023/06/index.html","a35d951e4a73076703aca72451823c44"],["/archives/2023/07/index.html","7bc18eae6046ed1f9c075225e59472e4"],["/archives/2023/07/page/2/index.html","51d235784f0741252ee9c138ea90c057"],["/archives/2023/07/page/3/index.html","aa9e8f7acbf4b3bfe3461c9addb17a6a"],["/archives/2023/08/index.html","e2d4f633632f3ea962e60ea910a1c127"],["/archives/2023/12/index.html","c73cdd07649238b0074aaa7d6432f866"],["/archives/2023/index.html","a08280bee311dcd9cab5a6360b2471a4"],["/archives/2023/page/2/index.html","0c4ec337f8505b1da5473a6f285fee97"],["/archives/2023/page/3/index.html","d36c4e35e11c32453fac9867be0b3a58"],["/archives/2023/page/4/index.html","b9a39a0c6fe8c3794f987d671042c03a"],["/archives/2023/page/5/index.html","12faf8d474f7f1fbc0fe5de5b0e66640"],["/archives/2023/page/6/index.html","69051ddd7e18330dc267da64211956c3"],["/archives/2023/page/7/index.html","fcbda71f2ab3c968876ea6fb69299187"],["/archives/2024/01/index.html","6b63772cf46dafa9d95c8aaef1544b8f"],["/archives/2024/09/index.html","fef68bbc9d615c975f1318215ae0d366"],["/archives/2024/10/index.html","6ae5a49e5dcd85242d883ba7eb16c4fd"],["/archives/2024/index.html","0739a2d591bb4f6d5e36facfa472675f"],["/archives/2025/01/index.html","38eb385bd6907393146128fee676bd5b"],["/archives/2025/02/index.html","34d339a1110c0bc94b09c72b3ecc3812"],["/archives/2025/08/index.html","a778c5199e411bc2d2558dcd9658e036"],["/archives/2025/11/index.html","e2b09873d68a83dd7e51c12373a87b48"],["/archives/2025/index.html","2f4e3b90f4c7443d7a99bf27c16db431"],["/archives/2026/02/index.html","eea180191066aa12ae59f2ebe7efde11"],["/archives/2026/03/index.html","95d39dbcfc6332df455f44a38678d7bb"],["/archives/2026/07/index.html","908d754552375d825814f626a7dfa808"],["/archives/2026/08/index.html","d20680b9acfd28b2629a0273fe7b1843"],["/archives/2026/10/index.html","ece6b0cebfd7446a9ecd6f176af0b545"],["/archives/2026/index.html","3848842082f77028e47b7fe495a74a39"],["/archives/index.html","7eef95c2585793af9cb730bc9f35a73a"],["/categories/CPP/CPPBasics/index.html","45b01029b5a10e692369ff9bbba58bd7"],["/categories/CPP/index.html","14e85312ac217eed6d4f9d3dcdea7b6a"],["/categories/CSharp/CSharpBasics/index.html","be4d8ca09ac48561325fc0234818dd81"],["/categories/CSharp/CSharpToolClass/index.html","320b3abcb9ab2264b6fe8f651899a54d"],["/categories/CSharp/index.html","8c3d89557ed5ace591e718ed61648931"],["/categories/CSharp/page/2/index.html","d9d2742d48d5064b84bff1c1843f9c0c"],["/categories/ComputerBasics/index.html","ee30356648a7bff0728c6ffa10f1f820"],["/categories/ComputerGraphics/Games/index.html","2d9ce62459cb63ef4f9076479c4bbdfd"],["/categories/ComputerGraphics/Physics-Based-Rendering/index.html","15f96b77f2e70f69c70f734866a7ce76"],["/categories/ComputerGraphics/index.html","2746ef9ad8794cb06173610e1d03ad8b"],["/categories/ConfigurationFile/index.html","4d93d000bdc390cabeff757878e47d5d"],["/categories/DesignPatterns/index.html","07f850cf2ca9456fbba5ac5a6e3293f0"],["/categories/DesignPatterns/page/2/index.html","554469f2daf1fd42e2845de5d27ef392"],["/categories/DesignPatterns/page/3/index.html","5f7450ac275b35effd22ad84be5b2f31"],["/categories/Lua/index.html","acab674ba604047cd6325414f454514f"],["/categories/RegularExpression/index.html","061ca9f5a1bbcf19a70007bd3300522d"],["/categories/Shoka/index.html","f22455322ee6b0e4ec533f6e9ec44848"],["/categories/Unity/UnityBasics/index.html","7b89691c1be89fcd329d430891de85c8"],["/categories/Unity/UnityFramework/index.html","ba15a144ef58f780370135ba11a44a85"],["/categories/Unity/UnityGames/Unity2DGames/index.html","0974723aba66fa15062e2e658cb0b33b"],["/categories/Unity/UnityGames/index.html","b7ca20d3097c7d15dca620b391c82528"],["/categories/Unity/UnityRender/UnityShader/index.html","10f980a48187c336572229542303e30e"],["/categories/Unity/UnityRender/UnityShaderBasics/index.html","0d2bcf9b25884d4fd3f8720ac685abf1"],["/categories/Unity/UnityRender/index.html","36aaab7b2dbb32b5f7a3c68366790ba5"],["/categories/Unity/UnityToolClass/index.html","5e391a9cfa5126f68038ac2106bd71bf"],["/categories/Unity/UnityToolClass/page/2/index.html","fe5d730ba5453ff273dfadc9f0811c42"],["/categories/Unity/index.html","c79351b4889ed904217344e50e3a7769"],["/categories/Unity/page/2/index.html","24b649057f536de426cd1f117a020df8"],["/categories/Unity/page/3/index.html","21d46ea4d4f403ff1a955bea42045f49"],["/categories/index.html","68a5ca5884775bfa5191703cf14fa329"],["/css/app.css","31e2c5482e9a134bf08cb0c53688b95b"],["/css/comment.css","986b0de1d0f4b1d97ed59c82fb2259e6"],["/css/mermaid.css","72633d6954fc748b2e5d6230036db1c4"],["/friends/index.html","ca7f317d30cb931e694ede3515c2aeb6"],["/games/index.html","41fc375e7711c09ebc1a25400f4d1321"],["/images/404.png","52d6ca721e50bf3fd2f09e0d2ebe6f6c"],["/images/algolia_logo.svg","fd40b88ac5370a5353a50b8175c1f367"],["/images/alipay.png","450fb18bd4e8041c49ced8f9c6a27fbf"],["/images/apple-touch-icon.png","c7e8e0062b8300b2134e6ae905db522b"],["/images/avatar.jpg","963522a511427c8366e6f29bc2b36ebd"],["/images/logo.svg","9fa6ef06ed8e8abf09a6197688bef461"],["/images/paypal.png","3652ad75520a9765da95f1408c4d3981"],["/images/play_disc.png","13a96370213881a22cfaa05bcaf1953c"],["/images/play_needle.png","ed199c599562491c1c27de4a8f3daa6f"],["/images/search.png","e576cdbf6d4df3f4587202d4795e0887"],["/images/wechatpay.png","a0cea8dd56607e6f4b5b5330a1669960"],["/index.html","8aa1aef62940e82477e518e2e1d275cc"],["/js/app.js","a113d4a0fcf522e31e0484a0c7a0708c"],["/page/2/index.html","5ff82fbb4a70f0bad4ed03ba9a494035"],["/page/3/index.html","91f3e87a5f1c4a9394d91d1c0efb632d"],["/page/4/index.html","1a7b12cbc9515c5a7bb2f1344b06859f"],["/page/5/index.html","f41cba6e5914c11bc6065fa4eb9fb0ca"],["/page/6/index.html","a19419db2bf874d9f7654dee3850d4a0"],["/page/7/index.html","a6cdbbb6bf654ab31ff44cb875294347"],["/page/8/index.html","cfc8748309541ebcd3705586565d0cd9"],["/page/9/index.html","b97d02cc1d443ea14b4e15d21253b7cd"],["/sw-register.js","d2a262cee34b648ede69bc187414ab23"],["/tags/2DGames/index.html","3a4dcc8a65e38c72eedfacbbef583d83"],["/tags/CPP/index.html","3f3128183fe688376b3d184549f48ba9"],["/tags/CSharp/index.html","141e033905070ed010642c0dcdab94c2"],["/tags/CSharp/page/2/index.html","054422b6761344f895576fff981e277f"],["/tags/ComputerGraphics/index.html","a66b6b421ef4504f7b4f7122adaf6065"],["/tags/ConfigurationFile/index.html","cfc742d626eb0e14ab6d87191291f57b"],["/tags/DesignPatterns/index.html","c5f8c276c7434ff4d1946cfce338b9fd"],["/tags/DesignPatterns/page/2/index.html","042f4962944d6a2ef9a17da02d30b27e"],["/tags/DesignPatterns/page/3/index.html","581c01065d2a650422bdfa70a23a2210"],["/tags/Games101/index.html","6d48c8d168dd94ba075631443c3d623c"],["/tags/Lua/index.html","b683f2b7b7d281a8c5d5346a98e9bc5a"],["/tags/Physics-Based-Rendering/index.html","fbc05b24ae1dcd08cd2c8be7b685404d"],["/tags/Shoka/index.html","ef0c510708cf21ef47af27e9dd2fb08d"],["/tags/Unity/index.html","9e40f76ea678fa03ad43eb49e0754aae"],["/tags/Unity/page/2/index.html","ba85b0734c21fe13aadf4ec240ad012b"],["/tags/Unity/page/3/index.html","f80610438baaadd5710ad0ef20645ae0"],["/tags/UnityShader/index.html","ae21bc4e83ea8d20a8d73b62fd1475fc"],["/tags/UnityUI/index.html","eba3ad538fca6731d33243a6fe90016a"],["/tags/index.html","46e27046d57a9bc0d5ffd5ef9dbde45b"],["/tags/操作系统/index.html","2fab05968ca4302fa9b0e1fcc8b3cf68"],["/tags/数据结构/index.html","77361e54fc494065f4bae414d865e7bf"],["/tags/正则表达式/index.html","0898fa0658c2565989aa2bc3f9154318"],["/tags/配置文件/index.html","4f1d7727789636adfb21ea91c6366c7e"]];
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
