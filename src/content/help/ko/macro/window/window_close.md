# close 메서드 (Window 개체)

[**닫기** 명령](../../cmd/file/app_exit)을 실행합니다.

### \[JavaScript\]

```javascript
close();
```

### \[VBScript\]

```vbscript
close
```

## 참고

이 메서드는 현재 문서를 닫습니다. 마지막 문서인 경우 창도 닫히는지는 [**창** 페이지](../../dlg/customize/window/index)의 **닫기 명령 선택 시 마지막 문서를 닫지 않음** 설정에 따라 결정됩니다.

모든 문서와 EmEditor를 닫으려면 `editor.ExecuteCommandByID( 4119 );`로 [**모두 닫기** 명령](../../cmd/file/exit_all)을 실행합니다.

Window 개체가 EmEditor 창이 아니면 오류가 발생합니다.

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
