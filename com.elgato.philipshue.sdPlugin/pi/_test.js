/*
<li class="listEntry" id="001788fffe21beba">
    <div class="title"><span class="heading">Bridge id:</span><span class="content">001788fffe21beba</span></div>
    <div class="subtitle"><span class="heading">Address:</span><span class="content">192.168.178.31</span></div>
    <div class="data"><span class="heading">Username:</span><span class="content">QNnwOguWqMXVS6Hhwkpy7a4m72ZU0PTk6Pn8owwO</span></div>
</li>
*/

/*
const list = [].map.call(document.querySelectorAll('.listEntry'), function(el) {
    const title = el.querySelector('.title .content').textContent;
    const subtitle = el.querySelector('.subtitle .content').textContent;
    const data = el.querySelector('.data .content').textContent;
    return { title, subtitle, data };
});

console.log(list);
*/

const o = {
    "001788fffe21beba": {
        "title": {
            "heading": "Bridge id",
            "content": "001788fffe21beba"
        },
        "subtitle": {
            "heading": "Address",
            "content": "192.168.178.31"
        },
        "data": {
            "heading": "Username",
            "content": "QNnwOguWqMXVS6Hhwkpy7a4m72ZU0PTk6Pn8owwO"
        }
    },
    "TheNextBestthing": {
        "title": {
            "heading": "Überschrift",
            "content": "und Inhalt"
        },
        "subtitle": {
            "heading": "Untertitel",
            "content": "Unter-Inhalt"
        },
        "data": {
            "heading": "Datensalat",
            "content": "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        }
    }
};

const createDivFromObj = (obj) => {
    return Object.keys(obj).map(key => {
        return `<div class="${key}">${
            Object.keys(obj[ key ]).map(subkey => {
                return `<span class="${subkey}">${obj[ key ][ subkey ]}</span>`;
            }
            ).join('')
            }</div>`;
    }).join('');
};

// console.log(createDivFromObj(o[ "001788fffe21beba" ]));

const createListEntryFromObj = (obj) => {
    return Object.keys(obj).map(key => {
        return `<li class="listEntry" id="${key}">${
            Object.keys(obj[ key ]).map(subkey => {
                return `<div class="${subkey}">${
                    Object.keys(obj[ key ][ subkey ]).map(subsubkey => {
                        return `<span class="${subsubkey}">${obj[ key ][ subkey ][ subsubkey ]}</span>`;
                    }
                    ).join('')
                    }</div>`;
            }
            ).join('')
            }</li>`;
    }).join('');
};

console.log(createListEntryFromObj(o));

const createStringFromObj = (obj) => {
    return Object.keys(obj).map(key => {
        return `<li class="listEntry" id="${key}">
    <div class="title"><span class="heading">${obj[ key ].title.heading}</span><span class="content">${obj[ key ].title.content}</span></div>
    <div class="subtitle"><span class="heading">${obj[ key ].subtitle.heading}</span><span class="content">${obj[ key ].subtitle.content}</span></div>
    <div class="data"><span class="heading">${obj[ key ].data.heading}</span><span class="content">${obj[ key ].data.content}</span></div>
</li>`;
    }).join('');
};


const wrapContentIfJSON = (content) => {
    return typeof content == 'object' ? JSON.stringify(content,null, 2).replaceAll('\n','<br />'): content || '';
}

const wrapContent = (content) => {
    return `<span class="content">${wrapContentIfJSON(content)}</span>`;
    return typeof content != 'object' ? `<span class="content">${wrapContentIfJSON(content)}</span>` : `<textarea class="content" value="${JSON.stringify(content, null, 2)}">${JSON.stringify(content, null, 2)}</textarea>`;
};

const createDiv = (obj) => {
    return typeof obj == 'object' ? `<div class="title"><span class="heading">${obj.heading || ''}</span>${wrapContent(obj.content)}</div>` : '';
}

const createListEntryTpl = (id, obj) => {
    return `<li class="listEntry" id="${id}">
        ${createDiv(obj.title)}
        ${createDiv(obj.subtitle)}
        ${createDiv(obj.data)}
    </li>`;

}
const createListEntry2 = (obj) => {
    return Object.entries(obj).map(([ key, value ]) => createListEntryTpl(key, value)).join('');
}

const o2 = structuredClone(o);
o2[ 'cloned' ] = {
    'title': {
        'heading': 'Cloned',
        'content': 'Object'
    },
    data: {
        heading: 'Data',
        content: o
    }
}
const b = createListEntry2(o2);


// const a = createListEntryTpl('001788fffe21beba', o[ "001788fffe21beba" ]);
// console.log(a);
// console.log('---');
console.clear();
console.log(b);


function objToArr(obj) {
    return Object.keys(obj).map(function(key) {
        return obj[ key ];
    });
}

function arrToObj(arr) {
    return arr.reduce(function(obj, item) {
        obj[ item.title.content ] = item;
        return obj;
    }, {});
}

export const interpolate = (template, obj) => {
    return template.replace(/\${([^}]+)}/g, (match, prop) => {
        return prop.split('.').reduce((a, f) => {
            return a ? a[ f ] : undefined;
        }, obj) ?? match;
    });
};


const arr = objToArr(o);
// console.log(arr);
const obj = arrToObj(arr);
// console.log(obj);

const createListEntry = (o) => {
    return interpolate(template, o);
};

const createDivDOM = (className, textContent) => {
    const div = document.createElement('div');
    div.className = className;
    div.textContent = textContent;
    return div;
};

function createListEntryDOM(o) {
    const li = document.createElement('li');
    li.className = 'listEntry';
    li.id = o.title.content;

    const title = document.createElement('div');
    title.className = 'title';
    const titleHeading = document.createElement('span');
    titleHeading.className = 'heading';
    titleHeading.textContent = o.title.heading;
    const titleContent = document.createElement('span');
    titleContent.className = 'content';
    titleContent.textContent = o.title.content;
    title.appendChild(titleHeading);
    title.appendChild(titleContent);

    const subtitle = document.createElement('div');
    subtitle.className = 'subtitle';
    const subtitleHeading = document.createElement('span');
    subtitleHeading.className = 'heading';
    subtitleHeading.textContent = o.subtitle.heading;
    const subtitleContent = document.createElement('span');
    subtitleContent.className = 'content';
    subtitleContent.textContent = o.subtitle.content;
    subtitle.appendChild(subtitleHeading);
    subtitle.appendChild(subtitleContent);

    const data = document.createElement('div');
    data.className = 'data';
    const dataHeading = document.createElement('span');
    dataHeading.className = 'heading';
    dataHeading.textContent = o.data.heading;
    const dataContent = document.createElement('span');
    dataContent.className = 'content';
    dataContent.textContent = o.data.content;
    data.appendChild(dataHeading);
    data.appendChild(dataContent);

    li.appendChild(title);
    li.appendChild(subtitle);
    li.appendChild(data);

    return li;
}

// console.log(createListEntry(o[ "001788fffe21beba" ]));

console.log('Done');