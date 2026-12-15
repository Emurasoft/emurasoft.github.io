# 매크로 편집 (튜토리얼)

EmEditor는 마지막으로 사용한 매크로를 자동으로 기본 매크로로 설정합니다. 기본 매크로를 편집하려면 [**매크로 편집** 명령](../../cmd/macros/macro_edit)을 선택하십시오. 매크로가 새 EmEditor 창에서 열립니다. 기본 매크로가 아닌 매크로를 열려면 [**매크로 선택** 명령](../../cmd/macros/macro_select)을 선택하고 편집할 매크로를 고르십시오. 그러면 해당 매크로가 기본 매크로로 설정됩니다. 이제 [**매크로 편집** 명령](../../cmd/macros/macro_edit)을 선택하여 매크로를 편집할 수 있습니다. 이 튜토리얼에서는 tutorial.jsee 또는 tutorial.vbee를 편집합니다.

둘 중 하나의 파일을 열면 다음 텍스트가 나타납니다.

### \[JavaScript\]

```javascript
document.selection.Text="EmEditor supports macros.";
```

### \[VBScript\]

```vbscript
document.selection.Text="EmEditor supports macros."
```
위의 코드는 [Text 속성](../selection/selection_text)을 사용하여 현재 커서 위치에 "EmEditor supports macros." 텍스트를 삽입하도록 EmEditor에 지시합니다.
