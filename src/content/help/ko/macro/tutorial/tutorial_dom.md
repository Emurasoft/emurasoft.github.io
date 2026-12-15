# 매크로 사양 (문서 개체 모델) (튜토리얼)

EmEditor 매크로 문서 개체 모델(DOM)의 사양에서는 [**Window 개체**](../window/index)가 현재 범위입니다. 즉, 범위를 명시하지 않은 속성과 메서드는 현재 [**Window 개체**](../window/index)를 가리킵니다.

예를 들어 첫 번째 `document`는 Window 개체의 [**document 속성**](../window/window_document)이며, 이는 웹 브라우저에서 사용하는 스크립트에도 적용됩니다. 웹 브라우저 스크립팅에 익숙한 사용자에게는 다음 코드가 더 친숙할 수 있습니다.

### \[JavaScript\]

```javascript
document.write("EmEditor supports macros.");
```

### \[VBScript\]

```vbscript
document.write "EmEditor supports macros."
```
위의 두 예시는 같은 결과를 냅니다. [Text 속성](../selection/selection_text)과 [write 메서드](../document/document_write)의 동작은 동일합니다.

EmEditor 매크로에서는 여러 개체를 사용할 수 있습니다. 매크로를 이렇게 설계한 것은 개체 지향 프로그래밍(OOP)을 구현하고, 확장성을 확보하며, 하나의 매크로에서 여러 창과 문서를 조작하는 등 앞으로의 매크로 기능 향상에 대응하기 위해서입니다.

EmEditor 매크로에서는 다음 개체를 사용할 수 있습니다.
- [Window 개체](../window/index) \- 기본 범위가 되므로 개체 이름을 지정할 필요가 없습니다. Windows 사용자 인터페이스의 메서드와 속성을 제공합니다. [document 속성](../window/window_document)을 사용하면 현재 문서에 대해 [Document 개체](../document/index)의 속성과 메서드를 사용할 수 있습니다. 또한 [editor 속성](../window/window_editor)을 사용하면 [Editor 개체](../editor/index)에 접근할 수 있습니다.
- [Document 개체](../document/index) \- 열려 있는 문서의 메서드와 속성을 제공합니다. 문서 전체의 요소에 적용되며 문서의 파일 이름, 설정 이름, 읽기 전용 상태와 같은 파일의 세부 정보를 포함합니다. 또한 [selection 속성](../document/document_selection)을 사용하면 현재 선택 범위와 커서 위치에 대해 [Selection 개체](../selection/index)를 사용할 수 있습니다.
- [Selection 개체](../selection/index) \- 현재 선택 범위와 커서 위치의 메서드와 속성을 제공합니다. 선택 범위의 선택 변경, 문자 변환, 커서 이동, 검색, 바꾸기 등 많은 메서드와 속성을 제공합니다.
- [Editor 개체](../editor/index) \- EmEditor 응용 프로그램 전체의 메서드와 속성을 제공합니다. 예를 들어 EmEditor 실행 파일의 경로와 버전, 새 파일이나 지정한 파일을 여는 데 사용하는 메서드와 속성을 제공합니다.
