# FindWindow 메서드 (Shell 개체)

클래스 이름 또는 창 제목(또는 둘 다)으로 최상위 [Window 개체](../window/index)를 찾습니다.

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wnd = shell.FindWindow( strClass, strCaption )
```

## 매개 변수

`strClass`

창의 클래스 이름을 지정합니다. 이 매개 변수가 비어 있으면 모든 클래스 이름이 일치합니다.

`strCaption`

창 이름(제목)을 지정합니다. 이 매개 변수가 비어 있으면 모든 창 이름이 일치합니다.

## 참고

일치하는 창이 없으면 이 메서드는 null(VBScript에서는 Nothing)을 반환합니다.

## 예시

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( "", "Calculator" );
wnd.SetForeground();
```

### \[VBScript\]

```vbscript
Set wnd = shell.FindWindow( "", "Calculator" )
wnd.SetForeground
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
