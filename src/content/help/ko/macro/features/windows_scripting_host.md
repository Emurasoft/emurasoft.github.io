# Windows 스크립트 호스트 (기능)

EmEditor는 Windows 스크립트 호스트(WSH)와 같은 스크립트 엔진(JScript 및 VBScript)으로 매크로를 실행하므로 다양한 Windows 구성 요소 개체 모델(COM) 개체를 사용할 수 있습니다. 예를 들어 RegExp 개체를 사용하여 정규식 검색을 하거나, FileSystemObject 개체로 파일을 조작하거나, WshShell 개체로 바로 가기를 만들거나 Windows 레지스트리를 조작하거나, WshNetwork 개체로 네트워크 기능을 사용할 수 있습니다. 또한 자동화를 지원하는 외부 응용 프로그램(Word, Excel 등)을 활용하여 EmEditor에서 만든 문서를 복사한 다음 외부 응용 프로그램에 붙여 넣고 인쇄하는 매크로를 만들어 실행할 수 있습니다.

## 참고

- 매크로는 EmEditor 자체에서 실행되므로 Windows 스크립트 호스트의 WScript 개체는 사용할 수 없습니다.
- V8은 ActiveXObject를 지원하지 않으므로 V8 엔진으로 실행되는 매크로에서는 COM 개체를 사용할 수 없습니다. COM 개체가 필요한 매크로에서는 V8을 선택하지 마십시오.
- Mac에서는 이러한 개체 중 일부만 사용할 수 있습니다. [Mac의 매크로](../../howto/mac/mac_macros)를 참조하십시오.
