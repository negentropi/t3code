internal import UIKit

/// The theme's screen color behind native Liquid Glass, synced from JS. Without it, bright or dark
/// content washes out the glass's labels. The view rounds its own corners.
@MainActor
enum GlassBacking {
  private static let views = NSHashTable<UIView>.weakObjects()

  static var color: UIColor? {
    didSet { for view in views.allObjects { view.backgroundColor = color } }
  }

  static func apply(to view: UIView) {
    views.add(view)
    view.backgroundColor = color
  }
}
