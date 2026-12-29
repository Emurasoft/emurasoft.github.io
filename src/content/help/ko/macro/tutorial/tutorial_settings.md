# 설정 읽기 및 변경 (튜토리얼)

## 구성의 설정

[`Config` 개체](../config/index)에는 [구성 속성](../../dlg/properties/index)의 설정이 들어 있습니다. 다음 매크로는 현재 구성의 탭 크기를 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

각 설정에 해당하는 속성은 [구성의 모든 설정](../config/settings_list) 페이지에서 확인할 수 있습니다.

다음 매크로는 모든 구성을 변경합니다.

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Indent.TabColumns = 2;
	cfg.Save();
}
```

모든 구성을 변경하기 전에 [**가져오기 및 내보내기** 명령](../../howto/customize/config_backup)으로 설정을 저장해 두십시오.

현재 문서의 구성을 변경하려면 구성의 이름을 씁니다.

```javascript
document.ConfigName = "JavaScript";
```

## 매크로의 값을 보관하려면

매크로는 다음에 실행할 때 사용할 값을 보관할 수 있습니다. `eeRegEmEditorUsers`와 매크로의 이름을 사용합니다.

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
n++;
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n );
status = n + "번 실행했습니다.";
```

텍스트에는 [`GetProfileString`](../editor/getprofilestring) 및 [`WriteProfileString`](../editor/writeprofilestring) 메서드를 사용합니다.
