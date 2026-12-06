//
//  ObjC.m
//  TaskPaper
//
//  Created by Jesse Grosjean on 7/6/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

#import <AppKit/AppKit.h>
#import "ObjC.h"

@implementation ObjC

+ (BOOL)catchException:(void(^)(void))tryBlock error:(__autoreleasing NSError **)error {
    @try {
        tryBlock();
        return YES;
    }
    @catch (NSException *exception) {
        if (error) {
            *error = [[NSError alloc] initWithDomain:exception.name code:0 userInfo:exception.userInfo];
        }
        return NO;
    }
}

// NSShowAnimationEffect has no replacement; NSCursor.disappearingItemCursor draws no animation.
+ (void)showPoofCenteredAt:(NSPoint)point size:(NSSize)size {
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
    NSShowAnimationEffect(NSAnimationEffectPoof, point, size, nil, nil, nil);
#pragma clang diagnostic pop
}

@end
